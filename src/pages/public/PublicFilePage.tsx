import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FileDown, Lock, Mail, Download, ShieldCheck, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const PublicFilePage = () => {
  const { code } = useParams<{ code: string }>();
  const [file, setFile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Gates
  const [passwordInput, setPasswordInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [passwordUnlocked, setPasswordUnlocked] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!code) { setNotFound(true); setLoading(false); return; }
      const { data, error } = await supabase
        .from("files")
        .select("*")
        .eq("download_code", code)
        .eq("is_active", true)
        .maybeSingle();

      if (!data || error) { setNotFound(true); setLoading(false); return; }

      // Check expiry
      if (data.expiry_date && new Date(data.expiry_date) < new Date()) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      // Check max downloads
      if (data.max_downloads && data.downloads >= data.max_downloads) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setFile(data);
      if (!data.password) setPasswordUnlocked(true);
      if (!data.email_gate) setEmailSubmitted(true);
      setLoading(false);
    };
    load();
  }, [code]);

  const handlePasswordSubmit = () => {
    if (passwordInput === file.password) {
      setPasswordUnlocked(true);
    } else {
      toast.error("Incorrect password");
    }
  };

  const handleEmailSubmit = () => {
    if (!emailInput || !emailInput.includes("@")) {
      toast.error("Enter a valid email");
      return;
    }
    setEmailSubmitted(true);
    toast.success("Email verified!");
  };

  const handleDownload = async () => {
    if (!file?.file_url) return;
    setDownloading(true);

    // Track download
    try {
      await (supabase.rpc as any)("increment_file_downloads", { file_id: file.id });
      await supabase.from("analytics_events").insert({
        user_id: file.user_id,
        event_type: "download",
        resource_type: "file",
        resource_id: file.id,
        device: /Mobi/i.test(navigator.userAgent) ? "Mobile" : "Desktop",
      });
    } catch {}

    // Open file
    window.open(file.file_url, "_blank");
    setDownloading(false);
  };

  const formatSize = (bytes: number | null) => {
    if (!bytes) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8]">
        <div className="animate-spin w-8 h-8 border-2 border-[#0A0A0A] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F8F8] px-4">
        <div className="w-16 h-16 rounded-2xl bg-[#F2F2F2] flex items-center justify-center mb-4">
          <Clock size={28} className="text-[#9B9B9B]" />
        </div>
        <h1 className="text-xl font-semibold text-[#0A0A0A] mb-2">File Unavailable</h1>
        <p className="text-sm text-[#8A8A8A] mb-6 text-center max-w-xs">This file doesn't exist, has expired, or has reached its download limit.</p>
        <a href="/" className="text-sm font-medium text-[#0A0A0A] underline">Go to Monefile</a>
      </div>
    );
  }

  const needsPassword = !passwordUnlocked;
  const needsEmail = !emailSubmitted;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl border border-[#E8E8E8] shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-[#0A0A0A] to-[#2A2A2A] p-8 text-center text-white">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
              <FileDown size={24} className="text-white" />
            </div>
            <h1 className="text-lg font-bold mb-1">{file.name}</h1>
            {file.description && <p className="text-sm text-white/70 max-w-xs mx-auto">{file.description}</p>}
            <div className="flex items-center justify-center gap-4 mt-4 text-xs text-white/50">
              {file.file_type && <span>{file.file_type.split("/").pop()?.toUpperCase()}</span>}
              {file.file_size && <span>{formatSize(file.file_size)}</span>}
              <span>{file.downloads.toLocaleString()} downloads</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-5">
            {needsPassword ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
                  <Lock size={16} className="text-amber-500" /> Password Required
                </div>
                <p className="text-xs text-[#8A8A8A]">This file is protected. Enter the password to continue.</p>
                <input type="password" value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} placeholder="Enter password"
                  className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all"
                  onKeyDown={(e) => e.key === "Enter" && handlePasswordSubmit()} />
                <button onClick={handlePasswordSubmit}
                  className="w-full bg-[#0A0A0A] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">
                  Unlock
                </button>
              </div>
            ) : needsEmail ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
                  <Mail size={16} className="text-blue-500" /> Email Required
                </div>
                <p className="text-xs text-[#8A8A8A]">Enter your email to access this file.</p>
                <input type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} placeholder="your@email.com"
                  className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all"
                  onKeyDown={(e) => e.key === "Enter" && handleEmailSubmit()} />
                <button onClick={handleEmailSubmit}
                  className="w-full bg-[#0A0A0A] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">
                  Continue
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl">
                  <ShieldCheck size={16} className="text-emerald-600" />
                  <span className="text-xs font-medium text-emerald-700">File verified & ready to download</span>
                </div>
                <button onClick={handleDownload} disabled={downloading}
                  className="w-full flex items-center justify-center gap-2 bg-[#0A0A0A] text-white py-3.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors active:scale-[0.98] disabled:opacity-50">
                  <Download size={18} /> {downloading ? "Preparing..." : "Download File"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Branding */}
        <div className="text-center mt-6">
          <a href="/" className="text-xs text-[#C0C0C0] hover:text-[#9B9B9B] transition-colors">
            Powered by <span className="font-semibold">Monefile</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default PublicFilePage;
