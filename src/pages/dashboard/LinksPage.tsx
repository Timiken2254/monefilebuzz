import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link2, MousePointerClick, Copy, Pencil, Trash2, ExternalLink } from "lucide-react";
import CreateLinkDialog from "@/components/dashboard/CreateLinkDialog";
import EditLinkDialog from "@/components/dashboard/EditLinkDialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

const LinksPage = () => {
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editLink, setEditLink] = useState<any>(null);

  const fetchLinks = async () => {
    const { data } = await supabase.from("links").select("*").order("created_at", { ascending: false });
    setLinks(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchLinks(); }, []);

  const totalClicks = links.reduce((sum, l) => sum + (l.clicks || 0), 0);

  const handleDelete = async (id: string) => {
    await supabase.from("links").delete().eq("id", id);
    toast.success("Link deleted");
    fetchLinks();
  };

  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
      <motion.div variants={fadeUp}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Links</h1>
            <p className="text-sm text-[#8A8A8A] mt-1 font-body">Manage and track all your shortened links.</p>
          </div>
          <CreateLinkDialog onCreated={fetchLinks} />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><Link2 size={18} className="text-blue-600" /></div>
            <span className="text-xs text-[#9B9B9B] font-body">Total Links</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{links.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center"><MousePointerClick size={18} className="text-emerald-600" /></div>
            <span className="text-xs text-[#9B9B9B] font-body">Total Clicks</span>
          </div>
          <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{totalClicks.toLocaleString()}</p>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#9B9B9B]">Loading...</div>
        ) : links.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#9B9B9B]">No links yet. Create your first short link!</div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                  <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Name</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs">Short Link</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs">Original URL</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-center">Status</TableHead>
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
                        <span className="text-sm text-blue-600 font-medium font-body">monefile.buzz/{link.short_code}</span>
                        <button onClick={() => { navigator.clipboard.writeText(`monefile.buzz/${link.short_code}`); toast.success("Copied!"); }} className="p-1 rounded-lg hover:bg-[#F2F2F2] transition-colors">
                          <Copy size={13} className="text-[#B0B0B0]" />
                        </button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 max-w-[240px]">
                        <span className="text-sm text-[#8A8A8A] truncate font-body">{link.original_url}</span>
                        <ExternalLink size={12} className="text-[#C0C0C0] shrink-0" />
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${link.is_active ? "bg-emerald-50 text-emerald-600" : "bg-[#F2F2F2] text-[#9B9B9B]"}`}>
                        {link.is_active ? "Active" : "Paused"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-sm font-semibold text-[#0A0A0A] font-body">{(link.clicks || 0).toLocaleString()}</TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setEditLink(link)} className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors"><Pencil size={14} className="text-[#9B9B9B]" /></button>
                        <button onClick={() => handleDelete(link.id)} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Trash2 size={14} className="text-[#9B9B9B]" /></button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </motion.div>

      {editLink && (
        <EditLinkDialog link={editLink} open={!!editLink} onOpenChange={(v) => { if (!v) setEditLink(null); }} onUpdated={fetchLinks} />
      )}
    </motion.div>
  );
};

export default LinksPage;
