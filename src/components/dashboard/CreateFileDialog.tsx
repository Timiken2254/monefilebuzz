import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileUp, Plus, Copy, Lock, Clock, Mail, Upload, Sparkles, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const generateDownloadCode = () => {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 7; i++) result += chars[Math.floor(Math.random() * chars.length)];
  return result;
};

interface CreateFileDialogProps {
  onCreated: () => void;
  trigger?: React.ReactNode;
}

const CreateFileDialog = ({ onCreated, trigger }: CreateFileDialogProps) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"upload" | "settings">("upload");
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [password, setPassword] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [maxDownloads, setMaxDownloads] = useState("");
  const [emailGate, setEmailGate] = useState(false);
  const [adsEnabled, setAdsEnabled] = useState(false);

  const reset = () => {
    setStep("upload");
    setFile(null);
    setName("");
    setDescription("");
    setPassword("");
    setExpiryDate("");
    setMaxDownloads("");
    setEmailGate(false);
    setAdsEnabled(false);
    setCreated(false);
    setGeneratedCode("");
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      if (!name) setName(f.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const handleCreate = async () => {
    if (!user) return;
    if (!file) { toast.error("Select a file to upload"); return; }
    if (!name.trim()) { toast.error("Enter a file name"); return; }

    setSaving(true);
    const code = generateDownloadCode();
    const filePath = `${user.id}/${code}-${file.name}`;

    // Upload file
    const { error: uploadError } = await supabase.storage.from("uploads").upload(filePath, file);
    if (uploadError) { toast.error("Upload failed: " + uploadError.message); setSaving(false); return; }

    const { data: { publicUrl } } = supabase.storage.from("uploads").getPublicUrl(filePath);

    const { error } = await supabase.from("files").insert({
      user_id: user.id,
      name: name.trim(),
      download_code: code,
      file_url: publicUrl,
      file_size: file.size,
      file_type: file.type,
      description: description || null,
      password: password || null,
      expiry_date: expiryDate || null,
      max_downloads: maxDownloads ? parseInt(maxDownloads) : null,
      email_gate: emailGate,
      ads_enabled: adsEnabled,
    });

    if (error) { toast.error(error.message); setSaving(false); return; }
    setGeneratedCode(code);
    setCreated(true);
    toast.success("File uploaded!");
    onCreated();
    setSaving(false);
  };

  const handleClose = () => { setOpen(false); setTimeout(reset, 200); };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose(); else setOpen(true); }}>
      <DialogTrigger asChild>
        {trigger || (
          <button className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm">
            <Plus size={16} /> Upload File
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-white border-[#E8E8E8] p-0 gap-0 rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F2F2F2]">
          <DialogTitle className="text-lg font-display font-semibold text-[#0A0A0A] flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center"><FileUp size={18} className="text-emerald-600" /></div>
            {created ? "File Uploaded!" : "Upload File"}
          </DialogTitle>
        </DialogHeader>

        {created ? (
          <div className="px-6 py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto"><Sparkles size={24} className="text-emerald-600" /></div>
            <p className="text-sm text-[#6B6B6B]">Your download page is ready</p>
            <div className="bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-emerald-600 font-body">monefile.buzz/f/{generatedCode}</span>
              <button onClick={() => { navigator.clipboard.writeText(`monefile.buzz/f/${generatedCode}`); toast.success("Copied!"); }}
                className="p-2 rounded-lg hover:bg-[#F2F2F2] transition-colors"><Copy size={14} className="text-[#6B6B6B]" /></button>
            </div>
            <button onClick={handleClose} className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">Done</button>
          </div>
        ) : (
          <div className="px-6 py-5 space-y-5">
            <div className="flex gap-1 bg-[#F5F5F5] rounded-xl p-1">
              <button onClick={() => setStep("upload")} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${step === "upload" ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#9B9B9B]"}`}>Upload</button>
              <button onClick={() => setStep("settings")} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${step === "settings" ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#9B9B9B]"}`}>Settings</button>
            </div>

            {step === "upload" ? (
              <div className="space-y-4">
                <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />
                {file ? (
                  <div className="bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0"><FileUp size={18} className="text-emerald-600" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#0A0A0A] truncate">{file.name}</p>
                      <p className="text-xs text-[#9B9B9B]">{formatSize(file.size)}</p>
                    </div>
                    <button onClick={() => { setFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                      className="p-1.5 rounded-lg hover:bg-[#F2F2F2] transition-colors"><X size={14} className="text-[#9B9B9B]" /></button>
                  </div>
                ) : (
                  <button onClick={() => fileInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-[#E0E0E0] rounded-xl p-8 flex flex-col items-center gap-3 hover:border-[#0A0A0A] hover:bg-[#FAFAFA] transition-all">
                    <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] flex items-center justify-center"><Upload size={20} className="text-[#9B9B9B]" /></div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-[#0A0A0A]">Click to upload</p>
                      <p className="text-xs text-[#9B9B9B] mt-1">PDF, ZIP, MP4, Images — up to 100MB</p>
                    </div>
                  </button>
                )}
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">File Name *</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Trading Ebook"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Description</label>
                  <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your file..."
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all resize-none h-20" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Lock size={12} /> Password Protection</label>
                  <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Leave empty for no password" type="password"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Clock size={12} /> Expiry Date</label>
                    <input type="datetime-local" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)}
                      className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Max Downloads</label>
                    <input type="number" value={maxDownloads} onChange={(e) => setMaxDownloads(e.target.value)} placeholder="Unlimited"
                      className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
                  <div><p className="text-sm font-medium text-[#0A0A0A] flex items-center gap-1.5"><Mail size={13} /> Email Gate</p>
                    <p className="text-xs text-[#9B9B9B]">Require email before download</p></div>
                  <button onClick={() => setEmailGate(!emailGate)} className="relative w-10 flex items-center">
                    <div className={`w-10 h-[22px] rounded-full transition-colors ${emailGate ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${emailGate ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
                    </div>
                  </button>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
                  <div><p className="text-sm font-medium text-[#0A0A0A]">Show Ads</p>
                    <p className="text-xs text-[#9B9B9B]">Monetize downloads with ads</p></div>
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
              {saving ? "Uploading..." : "Upload & Publish"}
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CreateFileDialog;
