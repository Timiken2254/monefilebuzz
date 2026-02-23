import { motion } from "framer-motion";
import { Link2, MousePointerClick, Copy, Pencil, Trash2, ExternalLink } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stats = [
  { label: "Total Links", value: "248", icon: Link2, color: "bg-blue-50", iconColor: "text-blue-600" },
  { label: "Total Clicks", value: "12,843", icon: MousePointerClick, color: "bg-emerald-50", iconColor: "text-emerald-600" },
];

const links = [
  { id: 1, name: "Portfolio Site", short: "mnfl.io/portfolio", original: "https://johndoe.com/portfolio/2024", clicks: 1842 },
  { id: 2, name: "Product Launch", short: "mnfl.io/launch", original: "https://mystore.com/products/new-release-v2", clicks: 3201 },
  { id: 3, name: "Blog Post", short: "mnfl.io/blog1", original: "https://medium.com/@johndoe/how-to-grow", clicks: 928 },
  { id: 4, name: "Discord Invite", short: "mnfl.io/discord", original: "https://discord.gg/abcdefghij", clicks: 4512 },
  { id: 5, name: "Resume PDF", short: "mnfl.io/resume", original: "https://drive.google.com/file/d/1abc/view", clicks: 612 },
  { id: 6, name: "YouTube Video", short: "mnfl.io/yt1", original: "https://youtube.com/watch?v=dQw4w9WgXcQ", clicks: 1748 },
];

const LinksPage = () => (
  <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
    <motion.div variants={fadeUp}>
      <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Links</h1>
      <p className="text-sm text-[#8A8A8A] mt-1 font-body">Manage and track all your shortened links.</p>
    </motion.div>

    {/* Stats */}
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

    {/* Table */}
    <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
      <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-[#F2F2F2] hover:bg-transparent">
            <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Name</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs">Short Link</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs">Original URL</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Clicks</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-right pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {links.map((link) => (
            <TableRow key={link.id} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
              <TableCell className="pl-6 font-medium text-[#0A0A0A] text-sm font-body">{link.name}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-blue-600 font-medium font-body">{link.short}</span>
                  <button className="p-1 rounded-lg hover:bg-[#F2F2F2] transition-colors" title="Copy">
                    <Copy size={13} className="text-[#B0B0B0]" />
                  </button>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5 max-w-[240px]">
                  <span className="text-sm text-[#8A8A8A] truncate font-body">{link.original}</span>
                  <ExternalLink size={12} className="text-[#C0C0C0] shrink-0" />
                </div>
              </TableCell>
              <TableCell className="text-right text-sm font-semibold text-[#0A0A0A] font-body">{link.clicks.toLocaleString()}</TableCell>
              <TableCell className="text-right pr-6">
                <div className="flex items-center justify-end gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors" title="Edit">
                    <Pencil size={14} className="text-[#9B9B9B] hover:text-blue-600" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="Delete">
                    <Trash2 size={14} className="text-[#9B9B9B] hover:text-red-500" />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      </div>
    </motion.div>
  </motion.div>
);

export default LinksPage;
