import { motion } from "framer-motion";
import { QrCode, ScanLine, Pencil, Download, BarChart3 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stats = [
  { label: "Total QR Codes", value: "36", icon: QrCode, color: "bg-amber-50", iconColor: "text-amber-600" },
  { label: "Total Scans", value: "9,412", icon: ScanLine, color: "bg-blue-50", iconColor: "text-blue-600" },
];

const qrCodes = [
  { id: 1, name: "Website Link", scans: 2841, color: "#0A0A0A" },
  { id: 2, name: "Instagram Bio", scans: 1920, color: "#7C3AED" },
  { id: 3, name: "Product Page", scans: 1504, color: "#2563EB" },
  { id: 4, name: "Menu PDF", scans: 1280, color: "#059669" },
  { id: 5, name: "WiFi Access", scans: 990, color: "#D97706" },
  { id: 6, name: "Event Tickets", scans: 877, color: "#DC2626" },
];

const QRPreview = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    {/* QR pattern */}
    {[0, 1, 2, 3, 4, 5, 6].map((row) =>
      [0, 1, 2, 3, 4, 5, 6].map((col) => {
        const isCorner =
          (row < 3 && col < 3) ||
          (row < 3 && col > 3) ||
          (row > 3 && col < 3);
        const isCenter = row === 3 && col === 3;
        const show = isCorner || isCenter || (row + col) % 3 === 0;
        return show ? (
          <rect
            key={`${row}-${col}`}
            x={8 + col * 12}
            y={8 + row * 12}
            width={10}
            height={10}
            rx={2}
            fill={color}
          />
        ) : null;
      })
    )}
  </svg>
);

const QRCodesPage = () => (
  <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
    <motion.div variants={fadeUp}>
      <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">QR Codes</h1>
      <p className="text-sm text-[#8A8A8A] mt-1 font-body">Create and manage your QR codes.</p>
    </motion.div>

    <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center`}>
              <s.icon size={18} className={s.iconColor} />
            </div>
            <span className="text-xs text-[#9B9B9B] font-body">{s.label}</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{s.value}</p>
        </div>
      ))}
    </motion.div>

    {/* QR Grid */}
    <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {qrCodes.map((qr) => (
        <div
          key={qr.id}
          className="group bg-white rounded-2xl border border-[#EFEFEF] p-6 hover:shadow-lg hover:shadow-black/[0.04] hover:-translate-y-1 transition-all duration-300"
        >
          {/* QR Preview */}
          <div className="w-full aspect-square rounded-xl bg-[#FAFAFA] border border-[#F2F2F2] flex items-center justify-center p-6 mb-5">
            <QRPreview color={qr.color} />
          </div>

          {/* Info */}
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">{qr.name}</h3>
            <span className="text-xs text-[#9B9B9B] font-body">{qr.scans.toLocaleString()} scans</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[#F2F2F2]">
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-[#6B6B6B] hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <Pencil size={13} /> Edit
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-[#6B6B6B] hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
              <Download size={13} /> Download
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-[#6B6B6B] hover:bg-violet-50 hover:text-violet-600 transition-colors">
              <BarChart3 size={13} /> Analytics
            </button>
          </div>
        </div>
      ))}
    </motion.div>
  </motion.div>
);

export default QRCodesPage;
