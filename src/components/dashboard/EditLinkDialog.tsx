import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link2, Lock, Clock, Tag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface EditLinkDialogProps {
  link: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: () => void;
}

const EditLinkDialog = ({ link, open, onOpenChange, onUpdated }: EditLinkDialogProps) => {
  const [name, setName] = useState("");
  const [originalUrl, setOriginalUrl] = useState("");
  const [password, setPassword] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [maxClicks, setMaxClicks] = useState("");
  const [ogTitle, setOgTitle] = useState("");
  const [ogDescription, setOgDescription] = useState("");
  const [tags, setTags] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (link) {
      setName(link.name || "");
      setOriginalUrl(link.original_url || "");
      setPassword(link.password || "");
      setExpiryDate(link.expiry_date ? new Date(link.expiry_date).toISOString().slice(0, 16) : "");
      setMaxClicks(link.max_clicks?.toString() || "");
      setOgTitle(link.og_title || "");
      setOgDescription(link.og_description || "");
      setTags(link.tags?.join(", ") || "");
      setIsActive(link.is_active ?? true);
    }
  }, [link]);

  const handleSave = async () => {
    if (!name.trim()) { toast.error("Name is required"); return; }
    if (!originalUrl.trim()) { toast.error("URL is required"); return; }
    setSaving(true);

    const { error } = await supabase.from("links").update({
      name: name.trim(),
      original_url: originalUrl.trim(),
      password: password || null,
      expiry_date: expiryDate || null,
      max_clicks: maxClicks ? parseInt(maxClicks) : null,
      og_title: ogTitle || null,
      og_description: ogDescription || null,
      tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      is_active: isActive,
    }).eq("id", link.id);

    if (error) { toast.error(error.message); } else { toast.success("Link updated"); onUpdated(); onOpenChange(false); }
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-white border-[#E8E8E8] p-0 gap-0 rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F2F2F2]">
          <DialogTitle className="text-lg font-display font-semibold text-[#0A0A0A] flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center"><Link2 size={18} className="text-blue-600" /></div>
            Edit Link
          </DialogTitle>
        </DialogHeader>
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Destination URL *</label>
            <input value={originalUrl} onChange={(e) => setOriginalUrl(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Lock size={12} /> Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Leave empty to remove" className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Clock size={12} /> Expiry</label>
              <input type="datetime-local" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
            </div>
            <div>
              <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Max Clicks</label>
              <input type="number" value={maxClicks} onChange={(e) => setMaxClicks(e.target.value)} placeholder="Unlimited" className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">OG Title</label>
            <input value={ogTitle} onChange={(e) => setOgTitle(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">OG Description</label>
            <input value={ogDescription} onChange={(e) => setOgDescription(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Tag size={12} /> Tags</label>
            <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="comma-separated" className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
            <div><p className="text-sm font-medium text-[#0A0A0A]">Active</p><p className="text-xs text-[#9B9B9B]">Disable to pause this link</p></div>
            <button onClick={() => setIsActive(!isActive)} className="relative w-10 flex items-center">
              <div className={`w-10 h-[22px] rounded-full transition-colors ${isActive ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${isActive ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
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

export default EditLinkDialog;
