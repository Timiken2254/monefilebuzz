import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const RedirectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [link, setLink] = useState<any>(null);
  const [passwordInput, setPasswordInput] = useState("");

  useEffect(() => {
    const resolve = async () => {
      if (!slug) { setNotFound(true); setLoading(false); return; }

      const { data, error } = await supabase
        .from("links")
        .select("*")
        .eq("short_code", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (!data || error) {
        // Also check custom_alias
        const { data: aliasData } = await supabase
          .from("links")
          .select("*")
          .eq("custom_alias", slug)
          .eq("is_active", true)
          .maybeSingle();

        if (!aliasData) { setNotFound(true); setLoading(false); return; }
        return processLink(aliasData);
      }

      processLink(data);
    };

    const processLink = async (data: any) => {
      // Check expiry
      if (data.expiry_date && new Date(data.expiry_date) < new Date()) {
        setNotFound(true); setLoading(false); return;
      }

      // Check max clicks
      if (data.max_clicks && data.clicks >= data.max_clicks) {
        setNotFound(true); setLoading(false); return;
      }

      // Check password
      if (data.password) {
        setLink(data);
        setNeedsPassword(true);
        setLoading(false);
        return;
      }

      // Track and redirect
      await trackAndRedirect(data);
    };

    resolve();
  }, [slug]);

  const trackAndRedirect = async (data: any) => {
    try {
      await (supabase.rpc as any)("increment_link_clicks", { link_id: data.id });
      await supabase.from("analytics_events").insert({
        user_id: data.user_id,
        event_type: "click",
        resource_type: "link",
        resource_id: data.id,
        device: /Mobi/i.test(navigator.userAgent) ? "Mobile" : "Desktop",
      });
    } catch {}

    window.location.href = data.original_url;
  };

  const handlePasswordSubmit = async () => {
    if (passwordInput === link.password) {
      setLoading(true);
      await trackAndRedirect(link);
    } else {
      toast.error("Incorrect password");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F8F8]">
        <div className="animate-spin w-8 h-8 border-2 border-[#0A0A0A] border-t-transparent rounded-full mb-4" />
        <p className="text-sm text-[#9B9B9B]">Redirecting...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F8F8] px-4">
        <h1 className="text-xl font-semibold text-[#0A0A0A] mb-2">Link Not Found</h1>
        <p className="text-sm text-[#8A8A8A] mb-6 text-center max-w-xs">This link doesn't exist, has expired, or has reached its click limit.</p>
        <a href="/" className="text-sm font-medium text-[#0A0A0A] underline">Go to Monefile</a>
      </div>
    );
  }

  if (needsPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8] px-4">
        <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E8E8E8] p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
            <Lock size={16} className="text-amber-500" /> Password Required
          </div>
          <p className="text-xs text-[#8A8A8A]">This link is protected. Enter the password to continue.</p>
          <input type="password" value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} placeholder="Enter password"
            className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all"
            onKeyDown={(e) => e.key === "Enter" && handlePasswordSubmit()} />
          <button onClick={handlePasswordSubmit}
            className="w-full bg-[#0A0A0A] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">
            Continue
          </button>
          <div className="text-center">
            <a href="/" className="text-xs text-[#C0C0C0] hover:text-[#9B9B9B]">Powered by Monefile</a>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default RedirectPage;
