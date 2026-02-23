import { useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign, TrendingUp, Wallet, Clock, ArrowUpRight, ArrowDownRight,
  FileText, Globe, Download, CreditCard, Building2, CheckCircle2, XCircle, Clock3,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};
const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

const earningsCards = [
  { label: "Total Earnings", value: "$1,284.50", change: "+22.4%", up: true, icon: DollarSign, color: "bg-green-50", iconColor: "text-green-600" },
  { label: "Today's Earnings", value: "$48.20", change: "+8.1%", up: true, icon: TrendingUp, color: "bg-blue-50", iconColor: "text-blue-600" },
  { label: "Yesterday", value: "$52.40", change: "-3.2%", up: false, icon: Clock, color: "bg-amber-50", iconColor: "text-amber-600" },
  { label: "This Month", value: "$412.80", change: "+18.5%", up: true, icon: DollarSign, color: "bg-emerald-50", iconColor: "text-emerald-600" },
  { label: "Pending Balance", value: "$198.40", change: "", up: true, icon: Clock3, color: "bg-violet-50", iconColor: "text-violet-600" },
  { label: "Withdrawable", value: "$1,086.10", change: "", up: true, icon: Wallet, color: "bg-cyan-50", iconColor: "text-cyan-600" },
];

const earningsOverTime = [
  { date: "Jan", files: 82, pages: 34 },
  { date: "Feb", files: 110, pages: 48 },
  { date: "Mar", files: 95, pages: 42 },
  { date: "Apr", files: 148, pages: 62 },
  { date: "May", files: 132, pages: 55 },
  { date: "Jun", files: 178, pages: 74 },
  { date: "Jul", files: 165, pages: 68 },
  { date: "Aug", files: 198, pages: 82 },
  { date: "Sep", files: 182, pages: 76 },
  { date: "Oct", files: 220, pages: 95 },
  { date: "Nov", files: 205, pages: 88 },
  { date: "Dec", files: 248, pages: 108 },
];

const earningsByCountry = [
  { country: "United States", flag: "🇺🇸", fileEarnings: "$482.30", pageEarnings: "$124.50", total: "$606.80" },
  { country: "United Kingdom", flag: "🇬🇧", fileEarnings: "$198.40", pageEarnings: "$68.20", total: "$266.60" },
  { country: "Canada", flag: "🇨🇦", fileEarnings: "$134.20", pageEarnings: "$42.80", total: "$177.00" },
  { country: "Germany", flag: "🇩🇪", fileEarnings: "$108.60", pageEarnings: "$32.10", total: "$140.70" },
  { country: "India", flag: "🇮🇳", fileEarnings: "$28.40", pageEarnings: "$12.60", total: "$41.00" },
  { country: "Brazil", flag: "🇧🇷", fileEarnings: "$32.10", pageEarnings: "$9.80", total: "$41.90" },
];

const fileEarnings = [
  { name: "Brand Kit 2024", downloads: 2104, rate: "$10/1K", earned: "$42.08", status: "active" },
  { name: "Product Photos", downloads: 1830, rate: "$10/1K", earned: "$36.60", status: "active" },
  { name: "Tutorial Slides", downloads: 1918, rate: "$10/1K", earned: "$38.36", status: "active" },
  { name: "Project Proposal", downloads: 1487, rate: "$10/1K", earned: "$29.74", status: "active" },
];

const pageEarnings = [
  { name: "Main Bio", views: 2340, rate: "$4/1K", earned: "$9.36", status: "active" },
  { name: "Music Links", views: 1102, rate: "$4/1K", earned: "$4.41", status: "active" },
  { name: "Merch Store", views: 617, rate: "$4/1K", earned: "$2.47", status: "active" },
];

const payoutHistory = [
  { id: "TXN-001284", date: "Feb 15, 2026", amount: "$250.00", method: "PayPal", status: "completed" },
  { id: "TXN-001198", date: "Jan 30, 2026", amount: "$180.00", method: "Bank Transfer", status: "completed" },
  { id: "TXN-001142", date: "Jan 15, 2026", amount: "$200.00", method: "PayPal", status: "completed" },
  { id: "TXN-001089", date: "Dec 30, 2025", amount: "$320.00", method: "Bank Transfer", status: "completed" },
  { id: "TXN-001045", date: "Dec 15, 2025", amount: "$134.50", method: "PayPal", status: "completed" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#EFEFEF] rounded-xl p-3 shadow-lg">
      <p className="text-xs font-semibold text-[#0A0A0A] mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="text-xs text-[#6B6B6B]">
          <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: p.color }} />
          {p.name}: ${p.value}
        </p>
      ))}
    </div>
  );
};

const EarningsPage = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "files" | "pages" | "payouts">("overview");

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Earnings</h1>
          <p className="text-sm text-[#8A8A8A] mt-1 font-body">Track revenue from your files and pages.</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors self-start">
          <Wallet size={16} /> Withdraw Funds
        </button>
      </motion.div>

      {/* Info Banner */}
      <motion.div variants={fadeUp} className="bg-amber-50 border border-amber-100 rounded-2xl p-4 sm:p-5">
        <p className="text-sm text-amber-800 font-body">
          <span className="font-semibold">💡 How earnings work:</span> You earn from <strong>file downloads</strong> and <strong>page views</strong> when ads are enabled. 
          Earnings are calculated based on location, traffic quality, and engagement. Links and QR codes drive traffic but don't directly generate revenue.
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={fadeUp} className="flex gap-1 bg-[#F2F2F2] rounded-xl p-1 w-fit overflow-x-auto">
        {(["overview", "files", "pages", "payouts"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all whitespace-nowrap ${
              activeTab === tab ? "bg-white text-[#0A0A0A] shadow-sm" : "text-[#6B6B6B] hover:text-[#0A0A0A]"
            }`}
          >
            {tab}
          </button>
        ))}
      </motion.div>

      {activeTab === "overview" && (
        <>
          {/* Cards */}
          <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {earningsCards.map((c) => (
              <div key={c.label} className="bg-white rounded-2xl border border-[#EFEFEF] p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-8 h-8 rounded-xl ${c.color} flex items-center justify-center`}>
                    <c.icon size={14} className={c.iconColor} />
                  </div>
                </div>
                <p className="text-xs text-[#9B9B9B] font-body mb-1">{c.label}</p>
                <p className="text-lg font-semibold text-[#0A0A0A] font-body">{c.value}</p>
                {c.change && (
                  <div className="flex items-center gap-1 mt-1">
                    {c.up ? <ArrowUpRight size={11} className="text-emerald-500" /> : <ArrowDownRight size={11} className="text-red-500" />}
                    <span className={`text-[10px] font-medium ${c.up ? "text-emerald-500" : "text-red-500"}`}>{c.change}</span>
                  </div>
                )}
              </div>
            ))}
          </motion.div>

          {/* Earnings Chart */}
          <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
            <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Earnings Over Time</h3>
            <p className="text-xs text-[#9B9B9B] mb-6 font-body">Revenue from files and pages</p>
            <div className="h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsOverTime}>
                  <defs>
                    <linearGradient id="filesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#059669" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="pagesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#7C3AED" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F2" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9B9B9B" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9B9B9B" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="files" name="Files" stroke="#059669" fill="url(#filesGrad)" strokeWidth={2} />
                  <Area type="monotone" dataKey="pages" name="Pages" stroke="#7C3AED" fill="url(#pagesGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /><span className="text-xs text-[#6B6B6B] font-body">Files</span></div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-violet-600" /><span className="text-xs text-[#6B6B6B] font-body">Pages</span></div>
            </div>
          </motion.div>

          {/* Earnings by Country */}
          <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
            <div className="p-5 sm:p-6 pb-0">
              <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Earnings by Country</h3>
              <p className="text-xs text-[#9B9B9B] mb-4 font-body">Revenue breakdown by location</p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                    <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Country</TableHead>
                    <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">File Earnings</TableHead>
                    <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Page Earnings</TableHead>
                    <TableHead className="text-[#9B9B9B] font-medium text-xs text-right pr-6">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {earningsByCountry.map((g) => (
                    <TableRow key={g.country} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
                      <TableCell className="pl-6 font-medium text-[#0A0A0A] text-sm font-body">
                        <span className="mr-2">{g.flag}</span>{g.country}
                      </TableCell>
                      <TableCell className="text-right text-sm text-[#0A0A0A] font-body">{g.fileEarnings}</TableCell>
                      <TableCell className="text-right text-sm text-[#0A0A0A] font-body">{g.pageEarnings}</TableCell>
                      <TableCell className="text-right pr-6 text-sm font-semibold text-emerald-600 font-body">{g.total}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        </>
      )}

      {activeTab === "files" && (
        <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
          <div className="p-5 sm:p-6 pb-0">
            <div className="flex items-center gap-2 mb-1">
              <FileText size={16} className="text-emerald-600" />
              <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">File Earnings</h3>
            </div>
            <p className="text-xs text-[#9B9B9B] mb-4 font-body">Revenue from file downloads (ads enabled)</p>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                  <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">File Name</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Downloads</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">CPM Rate</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Earned</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-center pr-6">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fileEarnings.map((f) => (
                  <TableRow key={f.name} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
                    <TableCell className="pl-6 font-medium text-[#0A0A0A] text-sm font-body">{f.name}</TableCell>
                    <TableCell className="text-right text-sm text-[#0A0A0A] font-body">{f.downloads.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-sm text-[#6B6B6B] font-body">{f.rate}</TableCell>
                    <TableCell className="text-right text-sm font-semibold text-emerald-600 font-body">{f.earned}</TableCell>
                    <TableCell className="text-center pr-6">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">Active</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      )}

      {activeTab === "pages" && (
        <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
          <div className="p-5 sm:p-6 pb-0">
            <div className="flex items-center gap-2 mb-1">
              <Globe size={16} className="text-violet-600" />
              <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">Page Earnings</h3>
            </div>
            <p className="text-xs text-[#9B9B9B] mb-4 font-body">Revenue from page views (ads enabled)</p>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                  <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Page Name</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Views</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">RPM Rate</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Earned</TableHead>
                  <TableHead className="text-[#9B9B9B] font-medium text-xs text-center pr-6">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageEarnings.map((p) => (
                  <TableRow key={p.name} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
                    <TableCell className="pl-6 font-medium text-[#0A0A0A] text-sm font-body">{p.name}</TableCell>
                    <TableCell className="text-right text-sm text-[#0A0A0A] font-body">{p.views.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-sm text-[#6B6B6B] font-body">{p.rate}</TableCell>
                    <TableCell className="text-right text-sm font-semibold text-violet-600 font-body">{p.earned}</TableCell>
                    <TableCell className="text-center pr-6">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-50 text-violet-600">Active</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      )}

      {activeTab === "payouts" && (
        <motion.div variants={fadeUp} className="space-y-6">
          {/* Payout methods */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <CreditCard size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0A0A0A] font-body">PayPal</p>
                <p className="text-xs text-[#9B9B9B] font-body">john@example.com</p>
              </div>
              <span className="ml-auto inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">Primary</span>
            </div>
            <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center">
                <Building2 size={20} className="text-violet-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0A0A0A] font-body">Bank Transfer</p>
                <p className="text-xs text-[#9B9B9B] font-body">****4821</p>
              </div>
              <span className="ml-auto inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F2F2F2] text-[#6B6B6B]">Secondary</span>
            </div>
          </div>

          {/* Payout History */}
          <div className="bg-white rounded-2xl border border-[#EFEFEF] overflow-hidden">
            <div className="p-5 sm:p-6 pb-0">
              <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">Payout History</h3>
              <p className="text-xs text-[#9B9B9B] mb-4 font-body">Your withdrawal history</p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#F2F2F2] hover:bg-transparent">
                    <TableHead className="text-[#9B9B9B] font-medium text-xs pl-6">Transaction ID</TableHead>
                    <TableHead className="text-[#9B9B9B] font-medium text-xs">Date</TableHead>
                    <TableHead className="text-[#9B9B9B] font-medium text-xs text-right">Amount</TableHead>
                    <TableHead className="text-[#9B9B9B] font-medium text-xs">Method</TableHead>
                    <TableHead className="text-[#9B9B9B] font-medium text-xs text-center pr-6">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payoutHistory.map((p) => (
                    <TableRow key={p.id} className="border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors">
                      <TableCell className="pl-6 text-sm text-[#0A0A0A] font-mono font-body">{p.id}</TableCell>
                      <TableCell className="text-sm text-[#6B6B6B] font-body">{p.date}</TableCell>
                      <TableCell className="text-right text-sm font-semibold text-[#0A0A0A] font-body">{p.amount}</TableCell>
                      <TableCell className="text-sm text-[#6B6B6B] font-body">{p.method}</TableCell>
                      <TableCell className="text-center pr-6">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">
                          <CheckCircle2 size={11} /> Completed
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default EarningsPage;
