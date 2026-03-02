import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Link2, Plus, Copy, Lock, Clock, Tag, Globe, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const generateShortCode = () => {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 6; i++) result += chars[Math.floor(Math.random() * chars.length)];
  return result;
};

interface CreateLinkDialogProps {
  onCreated: () => void;
  trigger?: React.ReactNode;
}

const CreateLinkDialog = ({ onCreated, trigger }: CreateLinkDialogProps) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"basic" | "advanced">("basic");
  const [saving, setSaving] = useState(false);

  // Basic
  const [originalUrl, setOriginalUrl] = useState("");
  const [name, setName] = useState("");
  const [customAlias, setCustomAlias] = useState("");

  // Advanced
  const [password, setPassword] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [maxClicks, setMaxClicks] = useState("");
  const [ogTitle, setOgTitle] = useState("");
  const [ogDescription, setOgDescription] = useState("");
  const [tags, setTags] = useState("");

  const [generatedCode, setGeneratedCode] = useState("");

  const reset = () => {
    setStep("basic");
    setOriginalUrl("");
    setName("");
    setCustomAlias("");
    setPassword("");
    setExpiryDate("");
    setMaxClicks("");
    setOgTitle("");
    setOgDescription("");
    setTags("");
    setGeneratedCode("");
  };

  const isValidUrl = (url: string) => {
    try { new URL(url); return true; } catch { return false; }
  };

  const handleCreate = async () => {
    if (!user) return;
    if (!originalUrl || !isValidUrl(originalUrl)) { toast.error("Enter a valid URL"); return; }
    if (!name.trim()) { toast.error("Enter a link name"); return; }

    setSaving(true);
    const shortCode = customAlias.trim() || generateShortCode();

    const { data: existing } = await supabase.from("links").select("id").eq("short_code", shortCode).maybeSingle();
    if (existing) { toast.error("Short code already taken"); setSaving(false); return; }

    const { error } = await supabase.from("links").insert({
      user_id: user.id,
      name: name.trim(),
      original_url: originalUrl.trim(),
      short_code: shortCode,
      custom_alias: customAlias.trim() || null,
      password: password || null,
      expiry_date: expiryDate || null,
      max_clicks: maxClicks ? parseInt(maxClicks) : null,
      og_title: ogTitle || null,
      og_description: ogDescription || null,
      tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    });

    if (error) { toast.error(error.message); setSaving(false); return; }

    setGeneratedCode(shortCode);
    toast.success("Link created!");
    onCreated();
    setSaving(false);
  };

  const handleClose = () => { setOpen(false); setTimeout(reset, 200); };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose(); else setOpen(true); }}>
      <DialogTrigger asChild>
        {trigger || (
          <button className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm">
            <Plus size={16} /> Create Link
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-white border-[#E8E8E8] p-0 gap-0 rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F2F2F2]">
          <DialogTitle className="text-lg font-display font-semibold text-[#0A0A0A] flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center"><Link2 size={18} className="text-blue-600" /></div>
            {generatedCode ? "Link Created!" : "Create Short Link"}
          </DialogTitle>
        </DialogHeader>

        {generatedCode ? (
          <div className="px-6 py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto"><Sparkles size={24} className="text-emerald-600" /></div>
            <p className="text-sm text-[#6B6B6B]">Your short link is ready</p>
            <div className="bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-blue-600 font-body">monefile.buzz/{generatedCode}</span>
              <button onClick={() => { navigator.clipboard.writeText(`monefile.buzz/${generatedCode}`); toast.success("Copied!"); }}
                className="p-2 rounded-lg hover:bg-[#F2F2F2] transition-colors"><Copy size={14} className="text-[#6B6B6B]" /></button>
            </div>
            <button onClick={handleClose} className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">Done</button>
          </div>
        ) : (
          <div className="px-6 py-5 space-y-5">
            {/* Tabs */}
            <div className="flex gap-1 bg-[#F5F5F5] rounded-xl p-1">
              <button onClick={() => setStep("basic")} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${step === "basic" ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#9B9B9B]"}`}>Basic</button>
              <button onClick={() => setStep("advanced")} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${step === "advanced" ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#9B9B9B]"}`}>Advanced</button>
            </div>

            {step === "basic" ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Link Name *</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Black Friday Sale"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Destination URL *</label>
                  <input value={originalUrl} onChange={(e) => setOriginalUrl(e.target.value)} placeholder="https://example.com/long-url"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5">
                    <Globe size={12} /> Custom Alias <span className="text-[#C0C0C0]">(optional)</span>
                  </label>
                  <div className="flex items-center bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#0A0A0A]/10 focus-within:border-[#0A0A0A] transition-all">
                    <span className="text-xs text-[#9B9B9B] pl-4 pr-1 font-body">monefile.buzz/</span>
                    <input value={customAlias} onChange={(e) => setCustomAlias(e.target.value.replace(/[^a-zA-Z0-9-_]/g, ""))} placeholder="custom-name"
                      className="flex-1 bg-transparent py-2.5 pr-4 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none" />
                  </div>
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
                    <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Max Clicks</label>
                    <input type="number" value={maxClicks} onChange={(e) => setMaxClicks(e.target.value)} placeholder="Unlimited"
                      className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">OG Title</label>
                  <input value={ogTitle} onChange={(e) => setOgTitle(e.target.value)} placeholder="Custom preview title"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">OG Description</label>
                  <input value={ogDescription} onChange={(e) => setOgDescription(e.target.value)} placeholder="Custom preview description"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5"><Tag size={12} /> Tags</label>
                  <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="campaign, social, promo (comma-separated)"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
              </div>
            )}

            <button onClick={handleCreate} disabled={saving}
              className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm disabled:opacity-50">
              {saving ? "Creating..." : "Create Short Link"}
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CreateLinkDialog;
