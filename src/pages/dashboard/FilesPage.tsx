import { motion } from "framer-motion";
import { FileUp, Download, Copy, Pencil, Trash2, DollarSign } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stats = [
  { label: "Total Files", value: "64", icon: FileUp, color: "bg-emerald-50", iconColor: "text-emerald-600" },
  { label: "Total Downloads", value: "8,291", icon: Download, color: "bg-blue-50", iconColor: "text-blue-600" },
];

const files = [
  { id: 1, name: "Brand Kit 2024", download: "mnfl.io/f/brandkit", ad: true, downloads: 2104, earnings: "$42.08" },
  { id: 2, name: "Product Photos", download: "mnfl.io/f/photos", ad: true, downloads: 1830, earnings: "$36.60" },
  { id: 3, name: "Resume Template", download: "mnfl.io/f/resume", ad: false, downloads: 952, earnings: "$0.00" },
  { id: 4, name: "Project Proposal", download: "mnfl.io/f/proposal", ad: true, downloads: 1487, earnings: "$29.74" },
  { id: 5, name: "Tutorial Slides", download: "mnfl.io/f/slides", ad: false, downloads: 1918, earnings: "$0.00" },
];

const FilesPage = () => (
  <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
    <motion.div variants={fadeUp}>
      <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Files</h1>
      <p className="text-sm text-[#8A8A8A] mt-1 font-body">Upload and manage your shared files.</p>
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
            <TableHead className="text-[#9B9B9B] font-medium text-xs">Download Link</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-center">Ads</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Downloads</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Earnings</TableHead>
            <TableHead className="text-[#9B9B9B] font-medium text-xs text-right pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map((file) => (
            <TableRow key={file.id} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
              <TableCell className="pl-6 font-medium text-[#0A0A0A] text-sm font-body">{file.name}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-emerald-600 font-medium font-body">{file.download}</span>
                  <button className="p-1 rounded-lg hover:bg-[#F2F2F2] transition-colors" title="Copy">
                    <Copy size={13} className="text-[#B0B0B0]" />
                  </button>
                </div>
              </TableCell>
              <TableCell className="text-center">
                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${file.ad ? "bg-emerald-50 text-emerald-600" : "bg-[#F2F2F2] text-[#9B9B9B]"}`}>
                  {file.ad ? "Yes" : "No"}
                </span>
              </TableCell>
              <TableCell className="text-right text-sm font-semibold text-[#0A0A0A] font-body">{file.downloads.toLocaleString()}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <DollarSign size={13} className="text-emerald-500" />
                  <span className="text-sm font-semibold text-[#0A0A0A] font-body">{file.earnings}</span>
                </div>
              </TableCell>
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

export default FilesPage;
