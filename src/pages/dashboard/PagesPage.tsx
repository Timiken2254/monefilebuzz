import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Globe, Eye, Copy, Pencil, Trash2, ExternalLink, Blocks } from "lucide-react";
import CreatePageDialog from "@/components/dashboard/CreatePageDialog";
import EditPageDialog from "@/components/dashboard/EditPageDialog";
import BioPageEditor from "@/components/dashboard/BioPageEditor";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

const PagesPage = () => {
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editPage, setEditPage] = useState<any>(null);
  const [editorPage, setEditorPage] = useState<any>(null);

  const fetchPages = async () => {
    const { data } = await supabase.from("pages").select("*").order("created_at", { ascending: false });
    setPages(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchPages(); }, []);

  const totalViews = pages.reduce((s, p) => s + (p.views || 0), 0);

  const handleDelete = async (id: string) => {
    await supabase.from("pages").delete().eq("id", id);
    toast.success("Page deleted");
    fetchPages();
  };

  if (editorPage) {
    return <BioPageEditor page={editorPage} onBack={() => { setEditorPage(null); fetchPages(); }} />;
  }

  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
      <motion.div variants={fadeUp}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Pages</h1>
            <p className="text-sm text-[#8A8A8A] mt-1 font-body">Create and manage your bio pages.</p>
          </div>
          <CreatePageDialog onCreated={fetchPages} />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center"><Globe size={18} className="text-violet-600" /></div>
            <span className="text-xs text-[#9B9B9B] font-body">Total Pages</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{pages.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><Eye size={18} className="text-blue-600" /></div>
            <span className="text-xs text-[#9B9B9B] font-body">Total Views</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{totalViews.toLocaleString()}</p>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#9B9B9B]">Loading...</div>
        ) : pages.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#9B9B9B]">No pages yet. Create your first bio page!</div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                  <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Name</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs">Page URL</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-center">Status</TableHead>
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
                        <span className="text-sm text-violet-600 font-medium font-body">monefile.buzz/p/{page.slug}</span>
                        <button onClick={() => { navigator.clipboard.writeText(`monefile.buzz/p/${page.slug}`); toast.success("Copied!"); }} className="p-1 rounded-lg hover:bg-[#F2F2F2] transition-colors"><Copy size={13} className="text-[#B0B0B0]" /></button>
                        <a href={`/p/${page.slug}`} target="_blank" rel="noopener" className="p-1 rounded-lg hover:bg-[#F2F2F2] transition-colors"><ExternalLink size={13} className="text-[#B0B0B0]" /></a>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${page.is_published ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                        {page.is_published ? "Published" : "Draft"}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${page.ads_enabled ? "bg-emerald-50 text-emerald-600" : "bg-[#F2F2F2] text-[#9B9B9B]"}`}>
                        {page.ads_enabled ? "Yes" : "No"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-sm font-semibold text-[#0A0A0A] font-body">{(page.views || 0).toLocaleString()}</TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setEditorPage(page)} className="p-1.5 rounded-lg hover:bg-violet-50 transition-colors" title="Edit Blocks"><Blocks size={14} className="text-[#9B9B9B]" /></button>
                        <button onClick={() => setEditPage(page)} className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors"><Pencil size={14} className="text-[#9B9B9B]" /></button>
                        <button onClick={() => handleDelete(page.id)} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Trash2 size={14} className="text-[#9B9B9B]" /></button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </motion.div>

      {editPage && (
        <EditPageDialog page={editPage} open={!!editPage} onOpenChange={(v) => { if (!v) setEditPage(null); }} onUpdated={fetchPages} />
      )}
    </motion.div>
  );
};

export default PagesPage;
