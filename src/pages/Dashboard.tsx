import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link2, FileUp, Globe, QrCode, Sparkles, Rocket } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import CreateLinkDialog from "@/components/dashboard/CreateLinkDialog";
import CreateFileDialog from "@/components/dashboard/CreateFileDialog";
import CreatePageDialog from "@/components/dashboard/CreatePageDialog";
import CreateQRDialog from "@/components/dashboard/CreateQRDialog";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

const Dashboard = () => {
  const { profile } = useAuth();
  const [counts, setCounts] = useState({ links: 0, files: 0, pages: 0, qr_codes: 0 });

  const fetchCounts = async () => {
    const [links, files, pages, qr] = await Promise.all([
      supabase.from("links").select("id", { count: "exact", head: true }),
      supabase.from("files").select("id", { count: "exact", head: true }),
      supabase.from("pages").select("id", { count: "exact", head: true }),
      supabase.from("qr_codes").select("id", { count: "exact", head: true }),
    ]);
    setCounts({
      links: links.count || 0,
      files: files.count || 0,
      pages: pages.count || 0,
      qr_codes: qr.count || 0,
    });
  };

  useEffect(() => { fetchCounts(); }, []);

  const displayName = profile?.first_name || profile?.display_name || "there";

  const actions = [
    { title: "Create Short Link", description: "Shorten any URL and track every click.", icon: Link2, color: "bg-blue-50", iconColor: "text-blue-600", borderColor: "border-blue-100",
      dialog: (trigger: React.ReactNode) => <CreateLinkDialog onCreated={fetchCounts} trigger={trigger} /> },
    { title: "Upload a File", description: "Share files instantly with a single link.", icon: FileUp, color: "bg-emerald-50", iconColor: "text-emerald-600", borderColor: "border-emerald-100",
      dialog: (trigger: React.ReactNode) => <CreateFileDialog onCreated={fetchCounts} trigger={trigger} /> },
    { title: "Create Bio Page", description: "Build a beautiful link-in-bio page.", icon: Globe, color: "bg-violet-50", iconColor: "text-violet-600", borderColor: "border-violet-100",
      dialog: (trigger: React.ReactNode) => <CreatePageDialog onCreated={fetchCounts} trigger={trigger} /> },
    { title: "Generate QR Code", description: "Create branded QR codes for any link.", icon: QrCode, color: "bg-amber-50", iconColor: "text-amber-600", borderColor: "border-amber-100",
      dialog: (trigger: React.ReactNode) => <CreateQRDialog onCreated={fetchCounts} trigger={trigger} /> },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-8">
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">
          Welcome back, <span className="text-[#0A0A0A]">{displayName}</span> 👋
        </h1>
        <p className="text-sm text-[#8A8A8A] mt-1 font-body">
          You have {counts.links} links, {counts.files} files, {counts.pages} pages, and {counts.qr_codes} QR codes.
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A0A0A] to-[#2A2A2A] p-8 text-white">
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium mb-4"><Sparkles size={12} /> What's New</div>
          <h2 className="text-2xl font-display font-semibold leading-tight mb-2">Monetize Every Link, File & Page</h2>
          <p className="text-sm text-white/70 leading-relaxed mb-6 font-body">Turn your content into revenue. Enable ads on your links, files, and bio pages.</p>
          <button className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/90 transition-colors">Start Earning <Rocket size={14} /></button>
        </div>
        <div className="absolute -right-10 -top-10 w-60 h-60 rounded-full bg-white/5" />
        <div className="absolute -right-5 -bottom-16 w-40 h-40 rounded-full bg-white/5" />
      </motion.div>

      <motion.div variants={fadeUp}>
        <h2 className="text-lg font-display font-semibold text-[#0A0A0A]">Quick Actions</h2>
        <p className="text-sm text-[#8A8A8A] mt-0.5 font-body">Get started in one click.</p>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => {
          const card = (
            <button key={action.title} className={`group text-left bg-white rounded-2xl border ${action.borderColor} p-6 hover:shadow-lg hover:shadow-black/[0.04] hover:-translate-y-1 transition-all duration-300 w-full`}>
              <div className={`w-11 h-11 rounded-xl ${action.color} flex items-center justify-center mb-4`}><action.icon size={20} className={action.iconColor} /></div>
              <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">{action.title}</h3>
              <p className="text-xs text-[#8A8A8A] leading-relaxed mb-4 font-body">{action.description}</p>
            </button>
          );
          return <div key={action.title}>{action.dialog(card)}</div>;
        })}
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
