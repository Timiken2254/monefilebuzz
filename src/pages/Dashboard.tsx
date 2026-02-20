import { motion } from "framer-motion";
import {
  Link2,
  FileUp,
  Globe,
  QrCode,
  ArrowRight,
  TrendingUp,
  Eye,
  MousePointerClick,
  Sparkles,
  Zap,
} from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stats = [
  { label: "Total Clicks", value: "12,843", change: "+12.5%", icon: MousePointerClick },
  { label: "Active Links", value: "248", change: "+8", icon: Link2 },
  { label: "Page Views", value: "5,621", change: "+22.3%", icon: Eye },
  { label: "Revenue", value: "$1,240", change: "+$180", icon: TrendingUp },
];

const actions = [
  {
    title: "Create Short Link",
    description: "Shorten any URL and track every click with real-time analytics.",
    icon: Link2,
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    borderColor: "border-blue-100",
  },
  {
    title: "Upload a File",
    description: "Share files instantly with a single link. Up to 500 MB per file.",
    icon: FileUp,
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    borderColor: "border-emerald-100",
  },
  {
    title: "Create Bio Page",
    description: "Build a beautiful link-in-bio page in minutes. No code needed.",
    icon: Globe,
    color: "bg-violet-50",
    iconColor: "text-violet-600",
    borderColor: "border-violet-100",
  },
  {
    title: "Generate QR Code",
    description: "Create branded QR codes for any link, file, or page.",
    icon: QrCode,
    color: "bg-amber-50",
    iconColor: "text-amber-600",
    borderColor: "border-amber-100",
  },
];

const Dashboard = () => {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-8">
      {/* Greeting */}
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">
          Welcome back, <span className="text-[#0A0A0A]">John</span> 👋
        </h1>
        <p className="text-sm text-[#8A8A8A] mt-1 font-body">
          Here's what's happening with your links today.
        </p>
      </motion.div>

      {/* Promo Banner */}
      <motion.div
        variants={fadeUp}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A0A0A] to-[#2A2A2A] p-8 text-white"
      >
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium mb-4">
            <Sparkles size={12} />
            New Feature
          </div>
          <h2 className="text-2xl font-display font-semibold leading-tight mb-2">
            Smart Link Analytics with AI Insights
          </h2>
          <p className="text-sm text-white/70 leading-relaxed mb-6 font-body">
            Understand your audience better with AI-powered click predictions,
            geo-targeting recommendations, and optimal posting times.
          </p>
          <button className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/90 transition-colors">
            Try it now
            <Zap size={14} />
          </button>
        </div>

        {/* Decorative circles */}
        <div className="absolute -right-10 -top-10 w-60 h-60 rounded-full bg-white/5" />
        <div className="absolute -right-5 -bottom-16 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute right-28 top-4 w-20 h-20 rounded-full bg-white/5" />
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl border border-[#EFEFEF] p-5 hover:shadow-md hover:shadow-black/[0.03] transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#F5F5F5] flex items-center justify-center">
                <stat.icon size={16} className="text-[#6B6B6B]" />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-semibold text-[#0A0A0A] font-body">{stat.value}</p>
            <p className="text-xs text-[#9B9B9B] mt-1 font-body">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Quick Actions heading */}
      <motion.div variants={fadeUp}>
        <h2 className="text-lg font-display font-semibold text-[#0A0A0A]">Quick Actions</h2>
        <p className="text-sm text-[#8A8A8A] mt-0.5 font-body">Get started in one click.</p>
      </motion.div>

      {/* Action Cards */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => (
          <button
            key={action.title}
            className={`group text-left bg-white rounded-2xl border ${action.borderColor} p-6 hover:shadow-lg hover:shadow-black/[0.04] hover:-translate-y-1 transition-all duration-300`}
          >
            <div className={`w-11 h-11 rounded-xl ${action.color} flex items-center justify-center mb-4`}>
              <action.icon size={20} className={action.iconColor} />
            </div>
            <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1 font-body">{action.title}</h3>
            <p className="text-xs text-[#8A8A8A] leading-relaxed mb-4 font-body">{action.description}</p>
            <div className="flex items-center gap-1 text-xs font-medium text-[#0A0A0A] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Get started <ArrowRight size={12} />
            </div>
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
