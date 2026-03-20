import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FileDown, ExternalLink, Instagram, Twitter, Youtube, Facebook, Github, Linkedin, Globe, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const SOCIAL_ICONS: Record<string, any> = {
  instagram: Instagram, twitter: Twitter, youtube: Youtube, facebook: Facebook,
  github: Github, linkedin: Linkedin, whatsapp: MessageCircle, website: Globe,
};

const PublicBioPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!slug) { setNotFound(true); setLoading(false); return; }
      const { data, error } = await supabase
        .from("pages")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (!data || error) { setNotFound(true); setLoading(false); return; }
      setPage(data);
      setLoading(false);

      // Track view
      try {
        await (supabase.rpc as any)("increment_page_views", { page_id: data.id });
        await supabase.from("analytics_events").insert({
          user_id: data.user_id,
          event_type: "view",
          resource_type: "page",
          resource_id: data.id,
          device: /Mobi/i.test(navigator.userAgent) ? "Mobile" : "Desktop",
        });
      } catch {}
    };
    load();
  }, [slug]);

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
        <h1 className="text-2xl font-semibold text-[#0A0A0A] mb-2">Page Not Found</h1>
        <p className="text-sm text-[#8A8A8A] mb-6">This bio page doesn't exist or isn't published.</p>
        <a href="/" className="text-sm font-medium text-[#0A0A0A] underline">Go to Monefile</a>
      </div>
    );
  }

  const blocks = Array.isArray(page.blocks) ? page.blocks : [];
  const themeColor = page.theme_color || "#0A0A0A";

  const fontClass = page.font_style === "serif" ? "font-serif" : page.font_style === "mono" ? "font-mono" : "";

  return (
    <div className={`min-h-screen bg-[#F8F8F8] py-8 px-4 ${fontClass}`}>
      <div className="max-w-md mx-auto space-y-5">
        {/* Profile */}
        <div className="text-center pt-6 pb-2">
          {page.avatar_url ? (
            <img src={page.avatar_url} alt={page.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover shadow-md" />
          ) : (
            <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold shadow-md"
              style={{ backgroundColor: themeColor }}>
              {(page.name || "P")[0].toUpperCase()}
            </div>
          )}
          <h1 className="text-xl font-bold text-[#0A0A0A]">{page.name}</h1>
          {page.description && <p className="text-sm text-[#6B6B6B] mt-1.5 max-w-xs mx-auto">{page.description}</p>}
        </div>

        {/* Blocks */}
        {blocks.map((block: any) => (
          <PublicBlock key={block.id} block={block} themeColor={themeColor} />
        ))}

        {/* Branding */}
        <div className="text-center pt-8 pb-4">
          <a href="/" className="text-xs text-[#C0C0C0] hover:text-[#9B9B9B] transition-colors">
            Powered by <span className="font-semibold">Monefile</span>
          </a>
        </div>
      </div>
    </div>
  );
};

const PublicBlock = ({ block, themeColor }: { block: any; themeColor: string }) => {
  switch (block.type) {
    case "link":
      if (!block.data?.label) return null;
      if (block.data.style === "outline") {
        return (
          <a href={block.data.url || "#"} target="_blank" rel="noopener noreferrer"
            className="block w-full text-center py-3.5 rounded-xl text-sm font-semibold border-2 transition-all hover:opacity-80 active:scale-[0.98]"
            style={{ borderColor: themeColor, color: themeColor }}>
            {block.data.label}
          </a>
        );
      }
      if (block.data.style === "ghost") {
        return (
          <a href={block.data.url || "#"} target="_blank" rel="noopener noreferrer"
            className="block w-full text-center py-3.5 text-sm font-semibold underline transition-all hover:opacity-80"
            style={{ color: themeColor }}>
            {block.data.label}
          </a>
        );
      }
      return (
        <a href={block.data.url || "#"} target="_blank" rel="noopener noreferrer"
          className="block w-full text-center py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98] shadow-sm"
          style={{ backgroundColor: themeColor }}>
          {block.data.label}
        </a>
      );

    case "text":
      return block.data?.content ? (
        <p className="text-sm text-[#4A4A4A] leading-relaxed text-center whitespace-pre-wrap">{block.data.content}</p>
      ) : null;

    case "image":
      return block.data?.url ? (
        <div>
          <img src={block.data.url} alt={block.data.alt || ""} className="w-full rounded-xl object-cover shadow-sm" />
          {block.data.caption && <p className="text-xs text-[#9B9B9B] text-center mt-2">{block.data.caption}</p>}
        </div>
      ) : null;

    case "file":
      return block.data?.label ? (
        <a href={block.data.downloadCode ? `/f/${block.data.downloadCode}` : "#"} target="_blank" rel="noopener"
          className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#E8E8E8] hover:shadow-md transition-all active:scale-[0.98]">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
            <FileDown size={18} className="text-emerald-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#0A0A0A]">{block.data.label}</p>
            {block.data.description && <p className="text-xs text-[#9B9B9B] truncate">{block.data.description}</p>}
          </div>
          <ExternalLink size={14} className="text-[#C0C0C0] shrink-0" />
        </a>
      ) : null;

    case "social": {
      const platforms = block.data?.platforms || [];
      if (platforms.length === 0) return null;
      return (
        <div className="flex items-center justify-center gap-3 py-2">
          {platforms.map((p: any) => {
            const Icon = SOCIAL_ICONS[p.platform] || Globe;
            return (
              <a key={p.platform} href={p.url} target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center hover:shadow-md transition-all active:scale-[0.95]">
                <Icon size={18} className="text-[#4A4A4A]" />
              </a>
            );
          })}
        </div>
      );
    }

    default:
      return null;
  }
};

export default PublicBioPage;
