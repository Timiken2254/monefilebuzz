import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { QrCode } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const styles = [{ id: "square", label: "Square" }, { id: "rounded", label: "Rounded" }, { id: "dots", label: "Dots" }];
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

interface EditQRDialogProps {
  qr: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: () => void;
}

const EditQRDialog = ({ qr, open, onOpenChange, onUpdated }: EditQRDialogProps) => {
  const [name, setName] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [color, setColor] = useState("#0A0A0A");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [style, setStyle] = useState("square");
  const [frameText, setFrameText] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (qr) {
      setName(qr.name || "");
      setTargetUrl(qr.target_url || "");
      setColor(qr.color || "#0A0A0A");
      setBgColor(qr.bg_color || "#FFFFFF");
      setStyle(qr.style || "square");
      setFrameText(qr.frame_text || "");
    }
  }, [qr]);

  const handleSave = async () => {
    if (!name.trim()) { toast.error("Name is required"); return; }
    setSaving(true);
    const { error } = await supabase.from("qr_codes").update({
      name: name.trim(), target_url: targetUrl.trim(),
      color, bg_color: bgColor, style, frame_text: frameText || null,
    }).eq("id", qr.id);
    if (error) { toast.error(error.message); } else { toast.success("QR code updated"); onUpdated(); onOpenChange(false); }
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-white border-[#E8E8E8] p-0 gap-0 rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F2F2F2]">
          <DialogTitle className="text-lg font-display font-semibold text-[#0A0A0A] flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center"><QrCode size={18} className="text-amber-600" /></div>
            Edit QR Code
          </DialogTitle>
        </DialogHeader>
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-xl border border-[#E8E8E8] p-2">
              <QRPreview color={color} bgColor={bgColor} style={style} />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Target URL</label>
            <input value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Style</label>
            <div className="flex gap-2">
              {styles.map((s) => (
                <button key={s.id} onClick={() => setStyle(s.id)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${style === s.id ? "border-[#0A0A0A] bg-[#0A0A0A] text-white" : "border-[#E8E8E8] text-[#6B6B6B]"}`}>{s.label}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Foreground Color</label>
            <div className="flex items-center gap-2">
              {presetColors.map((c) => (
                <button key={c} onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-lg border-2 transition-all ${color === c ? "border-[#0A0A0A] scale-110" : "border-transparent"}`}
                  style={{ backgroundColor: c }} />
              ))}
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-7 h-7 rounded-lg cursor-pointer border-0" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Background Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-7 h-7 rounded-lg cursor-pointer border-0" />
              <span className="text-xs text-[#9B9B9B]">{bgColor}</span>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Frame Text</label>
            <input value={frameText} onChange={(e) => setFrameText(e.target.value)} placeholder="e.g. Scan Me" className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 transition-all" />
          </div>
          <button onClick={handleSave} disabled={saving} className="w-full bg-[#0A0A0A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors disabled:opacity-50">
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditQRDialog;
