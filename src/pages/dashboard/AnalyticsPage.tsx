import { useState } from "react";
import { motion } from "framer-motion";
import {
  Eye, MousePointerClick, Download, ScanLine, DollarSign, TrendingUp, Percent, BarChart3,
  Globe, Smartphone, Monitor, Tablet, Activity, ArrowUpRight, ArrowDownRight,
  FileText, Link2, QrCode, Filter,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

/* ── KPI Data ── */
const kpis = [
  { label: "Page Views", value: "45,821", change: "+12.3%", up: true, icon: Eye, color: "bg-blue-50", iconColor: "text-blue-600" },
  { label: "Link Clicks", value: "18,492", change: "+8.7%", up: true, icon: MousePointerClick, color: "bg-emerald-50", iconColor: "text-emerald-600" },
  { label: "File Downloads", value: "8,291", change: "+15.2%", up: true, icon: Download, color: "bg-violet-50", iconColor: "text-violet-600" },
  { label: "QR Scans", value: "9,412", change: "+5.1%", up: true, icon: ScanLine, color: "bg-amber-50", iconColor: "text-amber-600" },
  { label: "Total Earnings", value: "$1,284.50", change: "+22.4%", up: true, icon: DollarSign, color: "bg-green-50", iconColor: "text-green-600" },
  { label: "Today's Earnings", value: "$48.20", change: "-3.1%", up: false, icon: TrendingUp, color: "bg-rose-50", iconColor: "text-rose-600" },
  { label: "Conversion Rate", value: "4.2%", change: "+0.8%", up: true, icon: Percent, color: "bg-cyan-50", iconColor: "text-cyan-600" },
  { label: "Avg. CTR", value: "12.4%", change: "+1.2%", up: true, icon: BarChart3, color: "bg-indigo-50", iconColor: "text-indigo-600" },
];

/* ── Chart Data ── */
const trafficOverTime = [
  { date: "Jan", views: 2400, clicks: 1200, downloads: 600 },
  { date: "Feb", views: 3200, clicks: 1800, downloads: 800 },
  { date: "Mar", views: 2800, clicks: 1500, downloads: 700 },
  { date: "Apr", views: 4200, clicks: 2400, downloads: 1100 },
  { date: "May", views: 3800, clicks: 2100, downloads: 950 },
  { date: "Jun", views: 5100, clicks: 2900, downloads: 1400 },
  { date: "Jul", views: 4600, clicks: 2600, downloads: 1200 },
  { date: "Aug", views: 5800, clicks: 3200, downloads: 1600 },
  { date: "Sep", views: 5200, clicks: 2800, downloads: 1350 },
  { date: "Oct", views: 6400, clicks: 3600, downloads: 1800 },
  { date: "Nov", views: 5900, clicks: 3300, downloads: 1550 },
  { date: "Dec", views: 7200, clicks: 4100, downloads: 2000 },
];

const trafficSources = [
  { name: "Direct", value: 35, color: "#0A0A0A" },
  { name: "Social", value: 25, color: "#2563EB" },
  { name: "Search", value: 18, color: "#059669" },
  { name: "Referral", value: 12, color: "#7C3AED" },
  { name: "QR Codes", value: 6, color: "#D97706" },
  { name: "Short Links", value: 4, color: "#DC2626" },
];

const deviceData = [
  { name: "Mobile", value: 58, color: "#0A0A0A" },
  { name: "Desktop", value: 34, color: "#6B6B6B" },
  { name: "Tablet", value: 8, color: "#B0B0B0" },
];

const geoData = [
  { country: "United States", clicks: 5420, downloads: 2180, earnings: "$482.30", flag: "🇺🇸" },
  { country: "United Kingdom", clicks: 2810, downloads: 1120, earnings: "$198.40", flag: "🇬🇧" },
  { country: "Canada", clicks: 1940, downloads: 860, earnings: "$134.20", flag: "🇨🇦" },
  { country: "Germany", clicks: 1680, downloads: 720, earnings: "$108.60", flag: "🇩🇪" },
  { country: "France", clicks: 1290, downloads: 540, earnings: "$72.50", flag: "🇫🇷" },
  { country: "Australia", clicks: 980, downloads: 410, earnings: "$64.80", flag: "🇦🇺" },
  { country: "India", clicks: 2140, downloads: 920, earnings: "$28.40", flag: "🇮🇳" },
  { country: "Brazil", clicks: 1520, downloads: 680, earnings: "$32.10", flag: "🇧🇷" },
];

const topFiles = [
  { name: "Brand Kit 2024", downloads: 2104, earnings: "$42.08", trend: "+18%" },
  { name: "Product Photos", downloads: 1830, earnings: "$36.60", trend: "+12%" },
  { name: "Tutorial Slides", downloads: 1918, earnings: "$38.36", trend: "+22%" },
];

const topLinks = [
  { name: "Discord Invite", clicks: 4512, ctr: "14.2%", trend: "+8%" },
  { name: "Product Launch", clicks: 3201, ctr: "11.8%", trend: "+15%" },
  { name: "Portfolio Site", clicks: 1842, ctr: "9.4%", trend: "+5%" },
];

const liveActivity = [
  { id: 1, type: "download", text: "Someone downloaded Brand Kit 2024", time: "2 min ago", icon: Download, country: "🇺🇸" },
  { id: 2, type: "scan", text: "QR code 'Website Link' was scanned", time: "5 min ago", icon: ScanLine, country: "🇬🇧" },
  { id: 3, type: "click", text: "Short link 'Discord Invite' was clicked", time: "8 min ago", icon: MousePointerClick, country: "🇩🇪" },
  { id: 4, type: "view", text: "Bio page 'Main Bio' was viewed", time: "12 min ago", icon: Eye, country: "🇨🇦" },
  { id: 5, type: "download", text: "Someone downloaded Tutorial Slides", time: "15 min ago", icon: Download, country: "🇫🇷" },
  { id: 6, type: "click", text: "Short link 'Product Launch' was clicked", time: "18 min ago", icon: MousePointerClick, country: "🇦🇺" },
  { id: 7, type: "scan", text: "QR code 'Menu PDF' was scanned", time: "22 min ago", icon: ScanLine, country: "🇮🇳" },
  { id: 8, type: "view", text: "Bio page 'Music Links' was viewed", time: "25 min ago", icon: Eye, country: "🇧🇷" },
];

const filters = ["All Time", "Today", "7 Days", "30 Days", "90 Days"];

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
  const [activeFilter, setActiveFilter] = useState("30 Days");

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Header + Filters */}
      <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Analytics</h1>
          <p className="text-sm text-[#8A8A8A] mt-1 font-body">Track performance across all your content.</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeFilter === f
                  ? "bg-[#0A0A0A] text-white"
                  : "bg-white border border-[#EFEFEF] text-[#6B6B6B] hover:border-[#0A0A0A]"
              }`}
            >
              {f}
            </button>
          ))}
          <button className="p-1.5 rounded-lg bg-white border border-[#EFEFEF] hover:border-[#0A0A0A] transition-colors">
            <Filter size={14} className="text-[#6B6B6B]" />
          </button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-[#EFEFEF] p-4 sm:p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className={`w-9 h-9 rounded-xl ${kpi.color} flex items-center justify-center`}>
                <kpi.icon size={16} className={kpi.iconColor} />
              </div>
              <span className="text-[10px] sm:text-xs text-[#9B9B9B] font-body leading-tight">{kpi.label}</span>
            </div>
            <p className="text-lg sm:text-2xl font-semibold text-[#0A0A0A] font-body">{kpi.value}</p>
            <div className="flex items-center gap-1 mt-1">
              {kpi.up ? (
                <ArrowUpRight size={12} className="text-emerald-500" />
              ) : (
                <ArrowDownRight size={12} className="text-red-500" />
              )}
              <span className={`text-xs font-medium ${kpi.up ? "text-emerald-500" : "text-red-500"}`}>{kpi.change}</span>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Traffic Over Time Chart */}
      <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Traffic Overview</h3>
        <p className="text-xs text-[#9B9B9B] mb-6 font-body">Views, clicks, and downloads over time</p>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trafficOverTime}>
              <defs>
                <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0A0A0A" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#0A0A0A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="clicksGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="downloadsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F2" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9B9B9B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9B9B9B" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="views" name="Views" stroke="#0A0A0A" fill="url(#viewsGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="clicks" name="Clicks" stroke="#2563EB" fill="url(#clicksGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="downloads" name="Downloads" stroke="#059669" fill="url(#downloadsGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center gap-6 mt-4 flex-wrap">
          {[
            { label: "Views", color: "#0A0A0A" },
            { label: "Clicks", color: "#2563EB" },
            { label: "Downloads", color: "#059669" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
              <span className="text-xs text-[#6B6B6B] font-body">{l.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Traffic Sources + Devices */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Traffic Sources */}
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Traffic Sources</h3>
          <p className="text-xs text-[#9B9B9B] mb-6 font-body">Where your visitors come from</p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-40 h-40 sm:w-48 sm:h-48 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={trafficSources} dataKey="value" cx="50%" cy="50%" outerRadius="85%" innerRadius="55%" paddingAngle={3}>
                    {trafficSources.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2.5 w-full">
              {trafficSources.map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                    <span className="text-sm text-[#0A0A0A] font-body">{s.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-[#0A0A0A] font-body">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Devices */}
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Devices</h3>
          <p className="text-xs text-[#9B9B9B] mb-6 font-body">Platform breakdown</p>
          <div className="space-y-5">
            {deviceData.map((d) => {
              const Icon = d.name === "Mobile" ? Smartphone : d.name === "Desktop" ? Monitor : Tablet;
              return (
                <div key={d.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <Icon size={16} className="text-[#6B6B6B]" />
                      <span className="text-sm text-[#0A0A0A] font-body">{d.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-[#0A0A0A] font-body">{d.value}%</span>
                  </div>
                  <div className="h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.value}%` }}
                      transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: d.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <h4 className="text-xs font-semibold text-[#0A0A0A] mb-3 font-body">Operating Systems</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "Android", pct: "32%" },
                { name: "iOS", pct: "26%" },
                { name: "Windows", pct: "24%" },
                { name: "macOS", pct: "14%" },
              ].map((os) => (
                <div key={os.name} className="flex items-center justify-between bg-[#FAFAFA] rounded-xl px-3 py-2.5">
                  <span className="text-xs text-[#6B6B6B] font-body">{os.name}</span>
                  <span className="text-xs font-semibold text-[#0A0A0A] font-body">{os.pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Geo Analytics */}
      <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body flex items-center gap-2">
              <Globe size={16} className="text-[#6B6B6B]" /> Geographic Analytics
            </h3>
            <p className="text-xs text-[#9B9B9B] font-body">Performance breakdown by country</p>
          </div>
        </div>
        <div className="overflow-x-auto -mx-5 sm:-mx-6 px-5 sm:px-6">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-[#F2F2F2]">
                <th className="text-left text-[10px] sm:text-xs text-[#9B9B9B] font-medium pb-3 font-body">Country</th>
                <th className="text-right text-[10px] sm:text-xs text-[#9B9B9B] font-medium pb-3 font-body">Clicks</th>
                <th className="text-right text-[10px] sm:text-xs text-[#9B9B9B] font-medium pb-3 font-body">Downloads</th>
                <th className="text-right text-[10px] sm:text-xs text-[#9B9B9B] font-medium pb-3 font-body">Earnings</th>
                <th className="text-right text-[10px] sm:text-xs text-[#9B9B9B] font-medium pb-3 font-body">Share</th>
              </tr>
            </thead>
            <tbody>
              {geoData.map((g) => {
                const totalClicks = geoData.reduce((a, b) => a + b.clicks, 0);
                const share = ((g.clicks / totalClicks) * 100).toFixed(1);
                return (
                  <tr key={g.country} className="border-b border-[#F8F8F8] hover:bg-[#FAFAFA] transition-colors">
                    <td className="py-3 text-sm font-body">
                      <span className="mr-2">{g.flag}</span>
                      <span className="text-[#0A0A0A] font-medium">{g.country}</span>
                    </td>
                    <td className="py-3 text-right text-sm text-[#0A0A0A] font-semibold font-body">{g.clicks.toLocaleString()}</td>
                    <td className="py-3 text-right text-sm text-[#0A0A0A] font-body">{g.downloads.toLocaleString()}</td>
                    <td className="py-3 text-right text-sm text-emerald-600 font-semibold font-body">{g.earnings}</td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-16 h-1.5 bg-[#F2F2F2] rounded-full overflow-hidden">
                          <div className="h-full bg-[#0A0A0A] rounded-full" style={{ width: `${share}%` }} />
                        </div>
                        <span className="text-xs text-[#9B9B9B] font-body w-10 text-right">{share}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Top Performers + Live Feed */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Top Files */}
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-1">
            <FileText size={14} className="text-emerald-600" />
            <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">Top Files</h3>
          </div>
          <p className="text-xs text-[#9B9B9B] mb-4 font-body">By downloads</p>
          <div className="space-y-3">
            {topFiles.map((f, i) => (
              <div key={f.name} className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA]">
                <span className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center text-xs font-bold text-emerald-600">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0A0A0A] truncate font-body">{f.name}</p>
                  <p className="text-xs text-[#9B9B9B] font-body">{f.downloads.toLocaleString()} downloads · {f.earnings}</p>
                </div>
                <span className="text-xs font-medium text-emerald-500">{f.trend}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Links */}
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-1">
            <Link2 size={14} className="text-blue-600" />
            <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">Top Links</h3>
          </div>
          <p className="text-xs text-[#9B9B9B] mb-4 font-body">By clicks</p>
          <div className="space-y-3">
            {topLinks.map((l, i) => (
              <div key={l.name} className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA]">
                <span className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-xs font-bold text-blue-600">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0A0A0A] truncate font-body">{l.name}</p>
                  <p className="text-xs text-[#9B9B9B] font-body">{l.clicks.toLocaleString()} clicks · {l.ctr} CTR</p>
                </div>
                <span className="text-xs font-medium text-blue-500">{l.trend}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-1">
            <Activity size={14} className="text-red-500" />
            <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">Live Activity</h3>
            <span className="ml-auto flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[10px] text-red-500 font-medium">LIVE</span>
            </span>
          </div>
          <p className="text-xs text-[#9B9B9B] mb-4 font-body">Real-time events</p>
          <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1">
            {liveActivity.map((event) => (
              <div key={event.id} className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-[#FAFAFA] transition-colors">
                <div className="w-7 h-7 rounded-lg bg-[#F2F2F2] flex items-center justify-center shrink-0 mt-0.5">
                  <event.icon size={13} className="text-[#6B6B6B]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#0A0A0A] font-body leading-snug">
                    {event.country} {event.text}
                  </p>
                  <p className="text-[10px] text-[#B0B0B0] mt-0.5 font-body">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Content Performance Bar Chart */}
      <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Content Performance</h3>
        <p className="text-xs text-[#9B9B9B] mb-6 font-body">Engagement by content type</p>
        <div className="h-56 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { name: "Links", views: 18492, engagement: 12400 },
              { name: "Files", views: 8291, engagement: 6200 },
              { name: "Pages", views: 5621, engagement: 3800 },
              { name: "QR Codes", views: 9412, engagement: 7100 },
            ]} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F2" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9B9B9B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9B9B9B" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="views" name="Total Views" fill="#0A0A0A" radius={[6, 6, 0, 0]} barSize={32} />
              <Bar dataKey="engagement" name="Engaged" fill="#E8E8E8" radius={[6, 6, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AnalyticsPage;
