import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { QrCode, Plus, Download, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const styles = [
  { id: "square", label: "Square" },
  { id: "rounded", label: "Rounded" },
  { id: "dots", label: "Dots" },
];

const targetTypes = [
  { id: "url", label: "URL / Short Link" },
  { id: "file", label: "File Download" },
  { id: "page", label: "Bio Page" },
];

const presetColors = ["#0A0A0A", "#1D4ED8", "#059669", "#7C3AED", "#DC2626", "#EA580C", "#0891B2"];

const QRPreview = ({ color, bgColor, style }: { color: string; bgColor: string; style: string }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <rect width="100" height="100" fill={bgColor} rx={style === "rounded" ? 8 : 0} />
    {[0,1,2,3,4,5,6].map((row) =>
      [0,1,2,3,4,5,6].map((col) => {
        const isCorner = (row < 3 && col < 3) || (row < 3 && col > 3) || (row > 3 && col < 3);
        const isCenter = row === 3 && col === 3;
        const show = isCorner || isCenter || (row + col) % 3 === 0;
        const rx = style === "dots" ? 5 : style === "rounded" ? 2 : 0;
        return show ? <rect key={`${row}-${col}`} x={8 + col * 12} y={8 + row * 12} width={10} height={10} rx={rx} fill={color} /> : null;
      })
    )}
  </svg>
);

interface CreateQRDialogProps {
  onCreated: () => void;
  trigger?: React.ReactNode;
}

const CreateQRDialog = ({ onCreated, trigger }: CreateQRDialogProps) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"content" | "design">("content");
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState(false);

  const [name, setName] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [targetType, setTargetType] = useState("url");
  const [color, setColor] = useState("#0A0A0A");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [style, setStyle] = useState("square");
  const [frameText, setFrameText] = useState("");
  const [isDynamic, setIsDynamic] = useState(true);

  const reset = () => {
    setStep("content");
    setName("");
    setTargetUrl("");
    setTargetType("url");
    setColor("#0A0A0A");
    setBgColor("#FFFFFF");
    setStyle("square");
    setFrameText("");
    setIsDynamic(true);
    setCreated(false);
  };

  const handleCreate = async () => {
    if (!user) return;
    if (!name.trim()) { toast.error("Enter a QR code name"); return; }
    if (!targetUrl.trim()) { toast.error("Enter a target URL"); return; }

    setSaving(true);
    const { error } = await supabase.from("qr_codes").insert({
      user_id: user.id,
      name: name.trim(),
      target_url: targetUrl.trim(),
      target_type: targetType,
      color,
      bg_color: bgColor,
      style,
      frame_text: frameText || null,
      is_dynamic: isDynamic,
    });

    if (error) { toast.error(error.message); setSaving(false); return; }
    setCreated(true);
    toast.success("QR code created!");
    onCreated();
    setSaving(false);
  };

  const handleClose = () => { setOpen(false); setTimeout(reset, 200); };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose(); else setOpen(true); }}>
      <DialogTrigger asChild>
        {trigger || (
          <button className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm">
            <Plus size={16} /> Create QR Code
          </button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-white border-[#E8E8E8] p-0 gap-0 rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F2F2F2]">
          <DialogTitle className="text-lg font-display font-semibold text-[#0A0A0A] flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center"><QrCode size={18} className="text-amber-600" /></div>
            {created ? "QR Code Created!" : "Create QR Code"}
          </DialogTitle>
        </DialogHeader>

        {created ? (
          <div className="px-6 py-8 text-center space-y-4">
            <div className="w-32 h-32 mx-auto rounded-2xl border border-[#E8E8E8] p-3">
              <QRPreview color={color} bgColor={bgColor} style={style} />
            </div>
            <p className="text-sm font-semibold text-[#0A0A0A]">{name}</p>
            {frameText && <p className="text-xs text-[#9B9B9B]">{frameText}</p>}
            <button onClick={handleClose} className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">Done</button>
          </div>
        ) : (
          <div className="px-6 py-5 space-y-5">
            <div className="flex gap-1 bg-[#F5F5F5] rounded-xl p-1">
              <button onClick={() => setStep("content")} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${step === "content" ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#9B9B9B]"}`}>Content</button>
              <button onClick={() => setStep("design")} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${step === "design" ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#9B9B9B]"}`}>Design</button>
            </div>

            {/* Live preview */}
            <div className="flex justify-center">
              <div className="w-28 h-28 rounded-xl border border-[#E8E8E8] p-2">
                <QRPreview color={color} bgColor={bgColor} style={style} />
              </div>
            </div>

            {step === "content" ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">QR Code Name *</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Business Card QR"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">QR Type</label>
                  <div className="flex gap-2">
                    {targetTypes.map((t) => (
                      <button key={t.id} onClick={() => setTargetType(t.id)}
                        className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${targetType === t.id ? "border-[#0A0A0A] bg-[#0A0A0A] text-white" : "border-[#E8E8E8] text-[#6B6B6B] hover:border-[#0A0A0A]"}`}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Target URL *</label>
                  <input value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} placeholder="https://example.com"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
                <div className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl border border-[#E8E8E8]">
                  <div>
                    <p className="text-sm font-medium text-[#0A0A0A]">Dynamic QR</p>
                    <p className="text-xs text-[#9B9B9B]">Change destination anytime without reprinting</p>
                  </div>
                  <button onClick={() => setIsDynamic(!isDynamic)} className="relative w-10 flex items-center">
                    <div className={`w-10 h-[22px] rounded-full transition-colors ${isDynamic ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${isDynamic ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Style</label>
                  <div className="flex gap-2">
                    {styles.map((s) => (
                      <button key={s.id} onClick={() => setStyle(s.id)}
                        className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${style === s.id ? "border-[#0A0A0A] bg-[#0A0A0A] text-white" : "border-[#E8E8E8] text-[#6B6B6B] hover:border-[#0A0A0A]"}`}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Foreground Color</label>
                  <div className="flex items-center gap-2">
                    {presetColors.map((c) => (
                      <button key={c} onClick={() => setColor(c)}
                        className={`w-8 h-8 rounded-lg border-2 transition-all ${color === c ? "border-[#0A0A0A] scale-110" : "border-transparent"}`}
                        style={{ backgroundColor: c }} />
                    ))}
                    <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-8 h-8 rounded-lg cursor-pointer border-0" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Background Color</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-8 h-8 rounded-lg cursor-pointer border-0" />
                    <span className="text-xs text-[#9B9B9B]">{bgColor}</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Frame Text (CTA)</label>
                  <input value={frameText} onChange={(e) => setFrameText(e.target.value)} placeholder="e.g. Scan Me, Download Now"
                    className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
                </div>
              </div>
            )}

            <button onClick={handleCreate} disabled={saving}
              className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm disabled:opacity-50">
              {saving ? "Creating..." : "Create QR Code"}
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CreateQRDialog;
