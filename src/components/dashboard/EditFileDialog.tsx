import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FileUp, Lock, Clock, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface EditFileDialogProps {
  file: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: () => void;
}

const EditFileDialog = ({ file, open, onOpenChange, onUpdated }: EditFileDialogProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [password, setPassword] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [maxDownloads, setMaxDownloads] = useState("");
  const [emailGate, setEmailGate] = useState(false);
  const [adsEnabled, setAdsEnabled] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (file) {
      setName(file.name || "");
      setDescription(file.description || "");
      setPassword(file.password || "");
      setExpiryDate(file.expiry_date ? new Date(file.expiry_date).toISOString().slice(0, 16) : "");
      setMaxDownloads(file.max_downloads?.toString() || "");
      setEmailGate(file.email_gate ?? false);
      setAdsEnabled(file.ads_enabled ?? false);
      setIsActive(file.is_active ?? true);
    }
  }, [file]);

  const handleSave = async () => {
    if (!name.trim()) { toast.error("Name is required"); return; }
    setSaving(true);

    const { error } = await supabase.from("files").update({
      name: name.trim(),
      description: description || null,
      password: password || null,
      expiry_date: expiryDate || null,
      max_downloads: maxDownloads ? parseInt(maxDownloads) : null,
      email_gate: emailGate,
      ads_enabled: adsEnabled,
      is_active: isActive,
    }).eq("id", file.id);

    if (error) { toast.error(error.message); } else { toast.success("File updated"); onUpdated(); onOpenChange(false); }
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-white border-[#E8E8E8] p-0 gap-0 rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F2F2F2]">
          <DialogTitle className="text-lg font-display font-semibold text-[#0A0A0A] flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center"><FileUp size={18} className="text-emerald-600" /></div>
            Edit File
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
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Lock size={12} /> Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Leave empty to remove" className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Clock size={12} /> Expiry</label>
              <input type="datetime-local" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
            </div>
            <div>
              <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Max Downloads</label>
              <input type="number" value={maxDownloads} onChange={(e) => setMaxDownloads(e.target.value)} placeholder="Unlimited" className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
            <div><p className="text-sm font-medium text-[#0A0A0A] flex items-center gap-1.5"><Mail size={13} /> Email Gate</p><p className="text-xs text-[#9B9B9B]">Require email before download</p></div>
            <button onClick={() => setEmailGate(!emailGate)} className="relative w-10 flex items-center">
              <div className={`w-10 h-[22px] rounded-full transition-colors ${emailGate ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${emailGate ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
              </div>
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
            <div><p className="text-sm font-medium text-[#0A0A0A]">Show Ads</p><p className="text-xs text-[#9B9B9B]">Monetize downloads</p></div>
            <button onClick={() => setAdsEnabled(!adsEnabled)} className="relative w-10 flex items-center">
              <div className={`w-10 h-[22px] rounded-full transition-colors ${adsEnabled ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${adsEnabled ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
              </div>
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
            <div><p className="text-sm font-medium text-[#0A0A0A]">Active</p><p className="text-xs text-[#9B9B9B]">Disable to pause downloads</p></div>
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

export default EditFileDialog;
