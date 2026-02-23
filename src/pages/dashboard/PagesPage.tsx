import { motion } from "framer-motion";
import { Globe, Eye, Copy, Pencil, Trash2, ExternalLink } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stats = [
  { label: "Total Pages", value: "12", icon: Globe, color: "bg-violet-50", iconColor: "text-violet-600" },
  { label: "Total Views", value: "5,621", icon: Eye, color: "bg-blue-50", iconColor: "text-blue-600" },
];

const pages = [
  { id: 1, name: "Main Bio", url: "mnfl.io/p/johndoe", views: 2340, ads: true },
  { id: 2, name: "Music Links", url: "mnfl.io/p/music", views: 1102, ads: true },
  { id: 3, name: "Portfolio", url: "mnfl.io/p/portfolio", views: 890, ads: false },
  { id: 4, name: "Contact Card", url: "mnfl.io/p/contact", views: 672, ads: false },
  { id: 5, name: "Merch Store", url: "mnfl.io/p/merch", views: 617, ads: true },
];

const PagesPage = () => (
  <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
    <motion.div variants={fadeUp}>
      <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Pages</h1>
      <p className="text-sm text-[#8A8A8A] mt-1 font-body">Create and manage your bio pages.</p>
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

    <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
      <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-[#F2F2F2] hover:bg-transparent">
            <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Name</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs">Page URL</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-center">Ads</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Views</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-right pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pages.map((page) => (
            <TableRow key={page.id} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
              <TableCell className="pl-6 font-medium text-[#0A0A0A] text-sm font-body">{page.name}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-violet-600 font-medium font-body">{page.url}</span>
                  <button className="p-1 rounded-lg hover:bg-[#F2F2F2] transition-colors" title="Copy">
                    <Copy size={13} className="text-[#B0B0B0]" />
                  </button>
                  <button className="p-1 rounded-lg hover:bg-[#F2F2F2] transition-colors" title="Visit">
                    <ExternalLink size={13} className="text-[#B0B0B0]" />
                  </button>
                </div>
              </TableCell>
              <TableCell className="text-center">
                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${page.ads ? "bg-emerald-50 text-emerald-600" : "bg-[#F2F2F2] text-[#9B9B9B]"}`}>
                  {page.ads ? "Yes" : "No"}
                </span>
              </TableCell>
              <TableCell className="text-right text-sm font-semibold text-[#0A0A0A] font-body">{page.views.toLocaleString()}</TableCell>
              <TableCell className="text-right pr-6">
                <div className="flex items-center justify-end gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors" title="Edit">
                    <Pencil size={14} className="text-[#9B9B9B]" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="Delete">
                    <Trash2 size={14} className="text-[#9B9B9B]" />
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

export default PagesPage;
