import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign, TrendingUp, Wallet, Clock3, ArrowUpRight,
  FileText, Globe, CreditCard, Building2, CheckCircle2,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

const EarningsPage = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "files" | "pages" | "payouts">("overview");
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [files, setFiles] = useState<any[]>([]);
  const [pages, setPages] = useState<any[]>([]);
  const [payouts, setPayouts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [earningsRes, filesRes, pagesRes, payoutsRes] = await Promise.all([
        supabase.from("earnings").select("amount"),
        supabase.from("files").select("*").eq("ads_enabled", true),
        supabase.from("pages").select("*").eq("ads_enabled", true),
        supabase.from("payouts").select("*").order("created_at", { ascending: false }),
      ]);
      setTotalEarnings((earningsRes.data || []).reduce((s, e) => s + Number(e.amount || 0), 0));
      setFiles(filesRes.data || []);
      setPages(pagesRes.data || []);
      setPayouts(payoutsRes.data || []);
      setLoading(false);
    };
    fetchData();
  }, []);

  const paidOut = payouts.filter(p => p.status === "completed").reduce((s, p) => s + Number(p.amount || 0), 0);
  const withdrawable = totalEarnings - paidOut;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Earnings</h1>
          <p className="text-sm text-[#8A8A8A] mt-1 font-body">Track revenue from your files and pages.</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors self-start">
          <Wallet size={16} /> Withdraw Funds
        </button>
      </motion.div>

      <motion.div variants={fadeUp} className="bg-amber-50 border border-amber-100 rounded-2xl p-4 sm:p-5">
        <p className="text-sm text-amber-800 font-body">
          <span className="font-semibold">💡 How earnings work:</span> You earn from <strong>file downloads</strong> and <strong>page views</strong> when ads are enabled.
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="flex gap-1 bg-[#F2F2F2] rounded-xl p-1 w-fit overflow-x-auto">
        {(["overview", "files", "pages", "payouts"] as const).map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all whitespace-nowrap ${activeTab === tab ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#6B6B6B] hover:text-[#0A0A0A]"}`}>
            {tab}
          </button>
        ))}
      </motion.div>

      {loading ? (
        <div className="p-8 text-center text-sm text-[#9B9B9B]">Loading earnings data...</div>
      ) : (
        <>
          {activeTab === "overview" && (
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {[
                { label: "Total Earnings", value: `$${totalEarnings.toFixed(2)}`, icon: DollarSign, color: "bg-green-50", iconColor: "text-green-600" },
                { label: "Paid Out", value: `$${paidOut.toFixed(2)}`, icon: CheckCircle2, color: "bg-blue-50", iconColor: "text-blue-600" },
                { label: "Withdrawable", value: `$${withdrawable.toFixed(2)}`, icon: Wallet, color: "bg-cyan-50", iconColor: "text-cyan-600" },
              ].map((c) => (
                <div key={c.label} className="bg-white rounded-2xl border border-[#EFEFEF] p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-9 h-9 rounded-xl ${c.color} flex items-center justify-center`}><c.icon size={16} className={c.iconColor} /></div>
                  </div>
                  <p className="text-xs text-[#9B9B9B] font-body mb-1">{c.label}</p>
                  <p className="text-xl font-semibold text-[#0A0A0A] font-body">{c.value}</p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "files" && (
            <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
              <div className="p-5 sm:p-6 pb-0">
                <div className="flex items-center gap-2 mb-1"><FileText size={16} className="text-emerald-600" /><h3 className="text-sm font-semibold text-[#0A0A0A] font-body">File Earnings</h3></div>
                <p className="text-xs text-[#9B9B9B] mb-4 font-body">Revenue from file downloads (ads enabled)</p>
              </div>
              {files.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#9B9B9B]">No files with ads enabled yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                        <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">File Name</TableHead>
                        <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Downloads</TableHead>
                        <TableHead className="text-[#9B9B9B] font-medium text-xs text-right pr-6">Earned</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {files.map((f) => (
                        <TableRow key={f.id} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
                          <TableCell className="pl-6 font-medium text-[#0A0A0A] text-sm font-body">{f.name}</TableCell>
                          <TableCell className="text-right text-sm text-[#0A0A0A] font-body">{(f.downloads || 0).toLocaleString()}</TableCell>
                          <TableCell className="text-right pr-6 text-sm font-semibold text-emerald-600 font-body">${Number(f.earnings || 0).toFixed(2)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "pages" && (
            <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
              <div className="p-5 sm:p-6 pb-0">
                <div className="flex items-center gap-2 mb-1"><Globe size={16} className="text-violet-600" /><h3 className="text-sm font-semibold text-[#0A0A0A] font-body">Page Earnings</h3></div>
                <p className="text-xs text-[#9B9B9B] mb-4 font-body">Revenue from page views (ads enabled)</p>
              </div>
              {pages.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#9B9B9B]">No pages with ads enabled yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                        <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Page Name</TableHead>
                        <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Views</TableHead>
                        <TableHead className="text-[#9B9B9B] font-medium text-xs text-right pr-6">Slug</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pages.map((p) => (
                        <TableRow key={p.id} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
                          <TableCell className="pl-6 font-medium text-[#0A0A0A] text-sm font-body">{p.name}</TableCell>
                          <TableCell className="text-right text-sm text-[#0A0A0A] font-body">{(p.views || 0).toLocaleString()}</TableCell>
                          <TableCell className="text-right pr-6 text-sm text-violet-600 font-body">{p.slug}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "payouts" && (
            <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
              <div className="p-5 sm:p-6 pb-0">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Payout History</h3>
                <p className="text-xs text-[#9B9B9B] mb-4 font-body">Your withdrawal history</p>
              </div>
              {payouts.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#9B9B9B]">No payouts yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                        <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Date</TableHead>
                        <TableHead className="text-[#9B9B9B] font-medium text-xs">Method</TableHead>
                        <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Amount</TableHead>
                        <TableHead className="text-[#9B9B9B] font-medium text-xs text-center pr-6">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payouts.map((p) => (
                        <TableRow key={p.id} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
                          <TableCell className="pl-6 text-sm text-[#0A0A0A] font-body">{new Date(p.created_at).toLocaleDateString()}</TableCell>
                          <TableCell className="text-sm text-[#0A0A0A] font-body">{p.method}</TableCell>
                          <TableCell className="text-right text-sm font-semibold text-[#0A0A0A] font-body">${Number(p.amount).toFixed(2)}</TableCell>
                          <TableCell className="text-center pr-6">
                            <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${p.status === "completed" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                              {p.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </motion.div>
          )}
        </>
      )}
    </motion.div>
  );
};

export default EarningsPage;
