import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileUp, Download, Copy, Pencil, Trash2, DollarSign } from "lucide-react";
import CreateFileDialog from "@/components/dashboard/CreateFileDialog";
import EditFileDialog from "@/components/dashboard/EditFileDialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

const FilesPage = () => {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editFile, setEditFile] = useState<any>(null);

  const fetchFiles = async () => {
    const { data } = await supabase.from("files").select("*").order("created_at", { ascending: false });
    setFiles(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchFiles(); }, []);

  const totalDownloads = files.reduce((s, f) => s + (f.downloads || 0), 0);

  const handleDelete = async (id: string) => {
    await supabase.from("files").delete().eq("id", id);
    toast.success("File deleted");
    fetchFiles();
  };

  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
      <motion.div variants={fadeUp}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Files</h1>
            <p className="text-sm text-[#8A8A8A] mt-1 font-body">Upload and manage your shared files.</p>
          </div>
          <CreateFileDialog onCreated={fetchFiles} />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center"><FileUp size={18} className="text-emerald-600" /></div>
            <span className="text-xs text-[#9B9B9B] font-body">Total Files</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{files.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><Download size={18} className="text-blue-600" /></div>
            <span className="text-xs text-[#9B9B9B] font-body">Total Downloads</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{totalDownloads.toLocaleString()}</p>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#9B9B9B]">Loading...</div>
        ) : files.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#9B9B9B]">No files yet. Upload your first file!</div>
        ) : (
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
                        <span className="text-sm text-emerald-600 font-medium font-body">monefile.buzz/f/{file.download_code}</span>
                        <button onClick={() => { navigator.clipboard.writeText(`monefile.buzz/f/${file.download_code}`); toast.success("Copied!"); }} className="p-1 rounded-lg hover:bg-[#F2F2F2] transition-colors">
                          <Copy size={13} className="text-[#B0B0B0]" />
                        </button>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${file.ads_enabled ? "bg-emerald-50 text-emerald-600" : "bg-[#F2F2F2] text-[#9B9B9B]"}`}>
                        {file.ads_enabled ? "Yes" : "No"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-sm font-semibold text-[#0A0A0A] font-body">{(file.downloads || 0).toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <DollarSign size={13} className="text-emerald-500" />
                        <span className="text-sm font-semibold text-[#0A0A0A] font-body">${Number(file.earnings || 0).toFixed(2)}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setEditFile(file)} className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors"><Pencil size={14} className="text-[#9B9B9B]" /></button>
                        <button onClick={() => handleDelete(file.id)} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Trash2 size={14} className="text-[#9B9B9B]" /></button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </motion.div>

      {editFile && (
        <EditFileDialog file={editFile} open={!!editFile} onOpenChange={(v) => { if (!v) setEditFile(null); }} onUpdated={fetchFiles} />
      )}
    </motion.div>
  );
};

export default FilesPage;
