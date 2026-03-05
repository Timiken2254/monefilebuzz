import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { QrCode, ScanLine, Pencil, Download, Trash2 } from "lucide-react";
import CreateQRDialog from "@/components/dashboard/CreateQRDialog";
import EditQRDialog from "@/components/dashboard/EditQRDialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

const QRPreview = ({ color, bgColor, style }: { color: string; bgColor?: string; style?: string }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <rect width="100" height="100" fill={bgColor || "#FFFFFF"} rx={style === "rounded" ? 8 : 0} />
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

const QRCodesPage = () => {
  const [qrCodes, setQrCodes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editQR, setEditQR] = useState<any>(null);

  const fetchQR = async () => {
    const { data } = await supabase.from("qr_codes").select("*").order("created_at", { ascending: false });
    setQrCodes(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchQR(); }, []);

  const totalScans = qrCodes.reduce((s, q) => s + (q.scans || 0), 0);

  const handleDelete = async (id: string) => {
    await supabase.from("qr_codes").delete().eq("id", id);
    toast.success("QR code deleted");
    fetchQR();
  };

  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
      <motion.div variants={fadeUp}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">QR Codes</h1>
            <p className="text-sm text-[#8A8A8A] mt-1 font-body">Create and manage your QR codes.</p>
          </div>
          <CreateQRDialog onCreated={fetchQR} />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center"><QrCode size={18} className="text-amber-600" /></div>
            <span className="text-xs text-[#9B9B9B] font-body">Total QR Codes</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{qrCodes.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><ScanLine size={18} className="text-blue-600" /></div>
            <span className="text-xs text-[#9B9B9B] font-body">Total Scans</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{totalScans.toLocaleString()}</p>
        </div>
      </motion.div>

      {loading ? (
        <div className="p-8 text-center text-sm text-[#9B9B9B]">Loading...</div>
      ) : qrCodes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-8 text-center text-sm text-[#9B9B9B]">No QR codes yet. Generate your first QR code!</div>
      ) : (
        <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {qrCodes.map((qr) => (
            <div key={qr.id} className="group bg-white rounded-2xl border border-[#EFEFEF] p-6 hover:shadow-lg hover:shadow-black/[0.04] hover:-translate-y-1 transition-all duration-300">
              <div className="w-full aspect-square rounded-xl bg-[#FAFAFA] border border-[#F2F2F2] flex items-center justify-center p-6 mb-5">
                <QRPreview color={qr.color || "#0A0A0A"} bgColor={qr.bg_color} style={qr.style} />
              </div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">{qr.name}</h3>
                <span className="text-xs text-[#9B9B9B] font-body">{(qr.scans || 0).toLocaleString()} scans</span>
              </div>
              {qr.frame_text && <p className="text-xs text-[#B0B0B0] mb-2">{qr.frame_text}</p>}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[#F2F2F2]">
                <button onClick={() => setEditQR(qr)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-[#6B6B6B] hover:bg-blue-50 hover:text-blue-600 transition-colors"><Pencil size={13} /> Edit</button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-[#6B6B6B] hover:bg-emerald-50 hover:text-emerald-600 transition-colors"><Download size={13} /> Download</button>
                <button onClick={() => handleDelete(qr.id)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-[#6B6B6B] hover:bg-red-50 hover:text-red-600 transition-colors"><Trash2 size={13} /> Delete</button>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {editQR && (
        <EditQRDialog qr={editQR} open={!!editQR} onOpenChange={(v) => { if (!v) setEditQR(null); }} onUpdated={fetchQR} />
      )}
    </motion.div>
  );
};

export default QRCodesPage;
