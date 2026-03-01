import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Eye, MousePointerClick, Download, ScanLine, DollarSign, TrendingUp, BarChart3,
  Globe, Smartphone, Monitor, Tablet, ArrowUpRight, ArrowDownRight, Filter,
} from "lucide-react";
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { supabase } from "@/integrations/supabase/client";

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#EFEFEF] rounded-xl p-3 shadow-lg">
      <p className="text-xs font-semibold text-[#0A0A0A] mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="text-xs text-[#6B6B6B]">
          <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: p.color }} />
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

const AnalyticsPage = () => {
  const [stats, setStats] = useState({ views: 0, clicks: 0, downloads: 0, scans: 0, earnings: 0 });
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [linksRes, filesRes, pagesRes, qrRes, earningsRes, eventsRes] = await Promise.all([
        supabase.from("links").select("clicks"),
        supabase.from("files").select("downloads, earnings"),
        supabase.from("pages").select("views"),
        supabase.from("qr_codes").select("scans"),
        supabase.from("earnings").select("amount"),
        supabase.from("analytics_events").select("*").order("created_at", { ascending: false }).limit(50),
      ]);

      const clicks = (linksRes.data || []).reduce((s, l) => s + (l.clicks || 0), 0);
      const downloads = (filesRes.data || []).reduce((s, f) => s + (f.downloads || 0), 0);
      const views = (pagesRes.data || []).reduce((s, p) => s + (p.views || 0), 0);
      const scans = (qrRes.data || []).reduce((s, q) => s + (q.scans || 0), 0);
      const earnings = (earningsRes.data || []).reduce((s, e) => s + Number(e.amount || 0), 0);

      setStats({ views, clicks, downloads, scans, earnings });
      setEvents(eventsRes.data || []);
      setLoading(false);
    };
    fetchData();
  }, []);

  const kpis = [
    { label: "Page Views", value: stats.views.toLocaleString(), icon: Eye, color: "bg-blue-50", iconColor: "text-blue-600" },
    { label: "Link Clicks", value: stats.clicks.toLocaleString(), icon: MousePointerClick, color: "bg-emerald-50", iconColor: "text-emerald-600" },
    { label: "File Downloads", value: stats.downloads.toLocaleString(), icon: Download, color: "bg-violet-50", iconColor: "text-violet-600" },
    { label: "QR Scans", value: stats.scans.toLocaleString(), icon: ScanLine, color: "bg-amber-50", iconColor: "text-amber-600" },
    { label: "Total Earnings", value: `$${stats.earnings.toFixed(2)}`, icon: DollarSign, color: "bg-green-50", iconColor: "text-green-600" },
    { label: "Total Events", value: events.length.toString(), icon: BarChart3, color: "bg-indigo-50", iconColor: "text-indigo-600" },
  ];

  // Aggregate events by device for pie chart
  const deviceCounts: Record<string, number> = {};
  events.forEach((e) => { const d = e.device || "Unknown"; deviceCounts[d] = (deviceCounts[d] || 0) + 1; });
  const deviceData = Object.entries(deviceCounts).map(([name, value]) => ({ name, value }));
  const deviceColors = ["#0A0A0A", "#6B6B6B", "#B0B0B0", "#D4D4D4"];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Analytics</h1>
        <p className="text-sm text-[#8A8A8A] mt-1 font-body">Track performance across all your content.</p>
      </motion.div>

      {loading ? (
        <div className="p-8 text-center text-sm text-[#9B9B9B]">Loading analytics...</div>
      ) : (
        <>
          <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="bg-white rounded-2xl border border-[#EFEFEF] p-4 sm:p-5">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`w-9 h-9 rounded-xl ${kpi.color} flex items-center justify-center`}><kpi.icon size={16} className={kpi.iconColor} /></div>
                  <span className="text-[10px] sm:text-xs text-[#9B9B9B] font-body leading-tight">{kpi.label}</span>
                </div>
                <p className="text-lg sm:text-2xl font-semibold text-[#0A0A0A] font-body">{kpi.value}</p>
              </div>
            ))}
          </motion.div>

          {/* Device breakdown */}
          {deviceData.length > 0 && (
            <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Devices</h3>
              <p className="text-xs text-[#9B9B9B] mb-6 font-body">Platform breakdown from analytics events</p>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-40 h-40 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={deviceData} dataKey="value" cx="50%" cy="50%" outerRadius="85%" innerRadius="55%" paddingAngle={3}>
                        {deviceData.map((_, i) => <Cell key={i} fill={deviceColors[i % deviceColors.length]} stroke="none" />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-2.5 w-full">
                  {deviceData.map((d, i) => (
                    <div key={d.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: deviceColors[i % deviceColors.length] }} />
                        <span className="text-sm text-[#0A0A0A] font-body">{d.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-[#0A0A0A] font-body">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Recent Events */}
          <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
            <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Recent Activity</h3>
            <p className="text-xs text-[#9B9B9B] mb-4 font-body">Latest analytics events</p>
            {events.length === 0 ? (
              <p className="text-sm text-[#9B9B9B] py-4">No events recorded yet. Activity will appear here as users interact with your content.</p>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {events.slice(0, 20).map((e) => (
                  <div key={e.id} className="flex items-center gap-3 py-2.5 border-b border-[#F5F5F5] last:border-0">
                    <div className="w-8 h-8 rounded-lg bg-[#F2F2F2] flex items-center justify-center">
                      {e.event_type === "click" && <MousePointerClick size={14} className="text-blue-600" />}
                      {e.event_type === "download" && <Download size={14} className="text-emerald-600" />}
                      {e.event_type === "view" && <Eye size={14} className="text-violet-600" />}
                      {e.event_type === "scan" && <ScanLine size={14} className="text-amber-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#0A0A0A] font-body">{e.event_type} on {e.resource_type}</p>
                      <p className="text-xs text-[#9B9B9B]">{e.country || "Unknown"} · {e.device || "Unknown"}</p>
                    </div>
                    <span className="text-xs text-[#B0B0B0]">{new Date(e.created_at).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </>
      )}
    </motion.div>
  );
};

export default AnalyticsPage;
