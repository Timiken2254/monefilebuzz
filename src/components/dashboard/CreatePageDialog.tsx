import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Globe, Plus, Copy, Sparkles, Type, Palette, Layout } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const templates = [
  { id: "minimal", label: "Minimal", desc: "Clean & simple" },
  { id: "creator", label: "Creator", desc: "Social-first" },
  { id: "business", label: "Business", desc: "Professional" },
  { id: "portfolio", label: "Portfolio", desc: "Showcase work" },
];

const themeColors = ["#0A0A0A", "#1D4ED8", "#059669", "#7C3AED", "#DC2626", "#EA580C", "#DB2777"];

const fontStyles = [
  { id: "default", label: "Default" },
  { id: "serif", label: "Serif" },
  { id: "mono", label: "Mono" },
  { id: "playful", label: "Playful" },
];

interface CreatePageDialogProps {
  onCreated: () => void;
  trigger?: React.ReactNode;
}

const CreatePageDialog = ({ onCreated, trigger }: CreatePageDialogProps) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"info" | "design">("info");
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState(false);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [template, setTemplate] = useState("minimal");
  const [themeColor, setThemeColor] = useState("#0A0A0A");
  const [fontStyle, setFontStyle] = useState("default");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [adsEnabled, setAdsEnabled] = useState(false);

  const reset = () => {
    setStep("info");
    setName("");
    setSlug("");
    setDescription("");
    setTemplate("minimal");
    setThemeColor("#0A0A0A");
    setFontStyle("default");
    setSeoTitle("");
    setSeoDescription("");
    setAdsEnabled(false);
    setCreated(false);
  };

  const handleCreate = async () => {
    if (!user) return;
    if (!name.trim()) { toast.error("Enter a page name"); return; }
    if (!slug.trim()) { toast.error("Enter a page URL slug"); return; }

    setSaving(true);

    const { data: existing } = await supabase.from("pages").select("id").eq("slug", slug.trim()).maybeSingle();
    if (existing) { toast.error("This URL is already taken"); setSaving(false); return; }

    const { error } = await supabase.from("pages").insert({
      user_id: user.id,
      name: name.trim(),
      slug: slug.trim(),
      description: description || null,
      template,
      theme_color: themeColor,
      font_style: fontStyle,
      seo_title: seoTitle || null,
      seo_description: seoDescription || null,
      ads_enabled: adsEnabled,
      blocks: [],
      is_published: false,
    });

    if (error) { toast.error(error.message); setSaving(false); return; }
    setCreated(true);
    toast.success("Bio page created!");
    onCreated();
    setSaving(false);
  };

  const handleClose = () => { setOpen(false); setTimeout(reset, 200); };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose(); else setOpen(true); }}>
      <DialogTrigger asChild>
        {trigger || (
          <button className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm">
            <Plus size={16} /> Create Page
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-white border-[#E8E8E8] p-0 gap-0 rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F2F2F2]">
          <DialogTitle className="text-lg font-display font-semibold text-[#0A0A0A] flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center"><Globe size={18} className="text-violet-600" /></div>
            {created ? "Page Created!" : "Create Bio Page"}
          </DialogTitle>
        </DialogHeader>

        {created ? (
          <div className="px-6 py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-violet-50 flex items-center justify-center mx-auto"><Sparkles size={24} className="text-violet-600" /></div>
            <p className="text-sm text-[#6B6B6B]">Your bio page is ready</p>
            <div className="bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-violet-600 font-body">monefile.buzz/p/{slug}</span>
              <button onClick={() => { navigator.clipboard.writeText(`monefile.buzz/p/${slug}`); toast.success("Copied!"); }}
                className="p-2 rounded-lg hover:bg-[#F2F2F2] transition-colors"><Copy size={14} className="text-[#6B6B6B]" /></button>
            </div>
            <p className="text-xs text-[#9B9B9B]">Head to your Pages dashboard to add blocks and publish.</p>
            <button onClick={handleClose} className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">Done</button>
          </div>
        ) : (
          <div className="px-6 py-5 space-y-5">
            <div className="flex gap-1 bg-[#F5F5F5] rounded-xl p-1">
              <button onClick={() => setStep("info")} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${step === "info" ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#9B9B9B]"}`}>Info</button>
              <button onClick={() => setStep("design")} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${step === "design" ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#9B9B9B]"}`}>Design</button>
            </div>

            {step === "info" ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Page Name *</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. My Link Hub"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Page URL *</label>
                  <div className="flex items-center bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#0A0A0A]/10 focus-within:border-[#0A0A0A] transition-all">
                    <span className="text-xs text-[#9B9B9B] pl-4 pr-1 font-body">monefile.buzz/p/</span>
                    <input value={slug} onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))} placeholder="your-page"
                      className="flex-1 bg-transparent py-2.5 pr-4 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Description</label>
                  <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What is this page about?"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all resize-none h-20" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">SEO Title</label>
                  <input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder="Custom title for search engines"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Layout size={12} /> Template</label>
                  <div className="grid grid-cols-2 gap-2">
                    {templates.map((t) => (
                      <button key={t.id} onClick={() => setTemplate(t.id)}
                        className={`p-3 rounded-xl text-left border transition-all ${template === t.id ? "border-[#0A0A0A] bg-[#FAFAFA]" : "border-[#E8E8E8] hover:border-[#0A0A0A]"}`}>
                        <p className="text-sm font-medium text-[#0A0A0A]">{t.label}</p>
                        <p className="text-xs text-[#9B9B9B]">{t.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Palette size={12} /> Theme Color</label>
                  <div className="flex items-center gap-2">
                    {themeColors.map((c) => (
                      <button key={c} onClick={() => setThemeColor(c)}
                        className={`w-8 h-8 rounded-lg border-2 transition-all ${themeColor === c ? "border-[#0A0A0A] scale-110" : "border-transparent"}`}
                        style={{ backgroundColor: c }} />
                    ))}
                    <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} className="w-8 h-8 rounded-lg cursor-pointer border-0" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Type size={12} /> Font Style</label>
                  <div className="flex gap-2">
                    {fontStyles.map((f) => (
                      <button key={f.id} onClick={() => setFontStyle(f.id)}
                        className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${fontStyle === f.id ? "border-[#0A0A0A] bg-[#0A0A0A] text-white" : "border-[#E8E8E8] text-[#6B6B6B] hover:border-[#0A0A0A]"}`}>
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
                  <div><p className="text-sm font-medium text-[#0A0A0A]">Show Ads</p>
                    <p className="text-xs text-[#9B9B9B]">Monetize page views</p></div>
                  <button onClick={() => setAdsEnabled(!adsEnabled)} className="relative w-10 flex items-center">
                    <div className={`w-10 h-[22px] rounded-full transition-colors ${adsEnabled ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${adsEnabled ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
                    </div>
                  </button>
                </div>
              </div>
            )}

            <button onClick={handleCreate} disabled={saving}
              className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm disabled:opacity-50">
              {saving ? "Creating..." : "Create Bio Page"}
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CreatePageDialog;
