import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Globe, Palette, Type, Layout } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const templates = [
  { id: "minimal", label: "Minimal" }, { id: "creator", label: "Creator" },
  { id: "business", label: "Business" }, { id: "portfolio", label: "Portfolio" },
];
const themeColors = ["#0A0A0A", "#1D4ED8", "#059669", "#7C3AED", "#DC2626", "#EA580C", "#DB2777"];
const fontStyles = [{ id: "default", label: "Default" }, { id: "serif", label: "Serif" }, { id: "mono", label: "Mono" }, { id: "playful", label: "Playful" }];

interface EditPageDialogProps {
  page: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: () => void;
}

const EditPageDialog = ({ page, open, onOpenChange, onUpdated }: EditPageDialogProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [template, setTemplate] = useState("minimal");
  const [themeColor, setThemeColor] = useState("#0A0A0A");
  const [fontStyle, setFontStyle] = useState("default");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [adsEnabled, setAdsEnabled] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (page) {
      setName(page.name || "");
      setDescription(page.description || "");
      setTemplate(page.template || "minimal");
      setThemeColor(page.theme_color || "#0A0A0A");
      setFontStyle(page.font_style || "default");
      setSeoTitle(page.seo_title || "");
      setSeoDescription(page.seo_description || "");
      setAdsEnabled(page.ads_enabled ?? false);
      setIsPublished(page.is_published ?? false);
    }
  }, [page]);

  const handleSave = async () => {
    if (!name.trim()) { toast.error("Name is required"); return; }
    setSaving(true);
    const { error } = await supabase.from("pages").update({
      name: name.trim(),
      description: description || null,
      template, theme_color: themeColor, font_style: fontStyle,
      seo_title: seoTitle || null, seo_description: seoDescription || null,
      ads_enabled: adsEnabled, is_published: isPublished,
    }).eq("id", page.id);
    if (error) { toast.error(error.message); } else { toast.success("Page updated"); onUpdated(); onOpenChange(false); }
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-white border-[#E8E8E8] p-0 gap-0 rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F2F2F2]">
          <DialogTitle className="text-lg font-display font-semibold text-[#0A0A0A] flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center"><Globe size={18} className="text-violet-600" /></div>
            Edit Page
          </DialogTitle>
        </DialogHeader>
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all resize-none h-20" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Layout size={12} /> Template</label>
            <div className="grid grid-cols-4 gap-2">
              {templates.map((t) => (
                <button key={t.id} onClick={() => setTemplate(t.id)}
                  className={`py-2 rounded-xl text-xs font-medium border transition-all ${template === t.id ? "border-[#0A0A0A] bg-[#0A0A0A] text-white" : "border-[#E8E8E8] text-[#6B6B6B]"}`}>{t.label}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Palette size={12} /> Theme Color</label>
            <div className="flex items-center gap-2">
              {themeColors.map((c) => (
                <button key={c} onClick={() => setThemeColor(c)}
                  className={`w-7 h-7 rounded-lg border-2 transition-all ${themeColor === c ? "border-[#0A0A0A] scale-110" : "border-transparent"}`}
                  style={{ backgroundColor: c }} />
              ))}
              <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} className="w-7 h-7 rounded-lg cursor-pointer border-0" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Type size={12} /> Font</label>
            <div className="flex gap-2">
              {fontStyles.map((f) => (
                <button key={f.id} onClick={() => setFontStyle(f.id)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${fontStyle === f.id ? "border-[#0A0A0A] bg-[#0A0A0A] text-white" : "border-[#E8E8E8] text-[#6B6B6B]"}`}>{f.label}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">SEO Title</label>
            <input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
            <div><p className="text-sm font-medium text-[#0A0A0A]">Published</p><p className="text-xs text-[#9B9B9B]">Make page publicly visible</p></div>
            <button onClick={() => setIsPublished(!isPublished)} className="relative w-10 flex items-center">
              <div className={`w-10 h-[22px] rounded-full transition-colors ${isPublished ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${isPublished ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
              </div>
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
            <div><p className="text-sm font-medium text-[#0A0A0A]">Show Ads</p><p className="text-xs text-[#9B9B9B]">Monetize page views</p></div>
            <button onClick={() => setAdsEnabled(!adsEnabled)} className="relative w-10 flex items-center">
              <div className={`w-10 h-[22px] rounded-full transition-colors ${adsEnabled ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${adsEnabled ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
              </div>
            </button>
          </div>
          <button onClick={handleSave} disabled={saving} className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors disabled:opacity-50">
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditPageDialog;
