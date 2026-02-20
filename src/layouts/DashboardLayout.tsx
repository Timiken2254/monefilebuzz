import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Link2,
  FileUp,
  Globe,
  BarChart3,
  DollarSign,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Links", icon: Link2, path: "/dashboard/links" },
  { label: "Files", icon: FileUp, path: "/dashboard/files" },
  { label: "Pages", icon: Globe, path: "/dashboard/pages" },
  { label: "Analytics", icon: BarChart3, path: "/dashboard/analytics" },
  { label: "Earnings", icon: DollarSign, path: "/dashboard/earnings" },
];

const bottomItems = [
  { label: "Settings", icon: Settings, path: "/dashboard/settings" },
];

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === "/dashboard") return location.pathname === "/dashboard";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex w-full bg-[#F8F8F8]">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 h-screen bg-white border-r border-[#E8E8E8] flex flex-col z-40"
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-5 border-b border-[#E8E8E8]">
          <span className="font-display text-xl font-semibold text-[#0A0A0A] tracking-tight">
            {collapsed ? "M" : "Monefile"}
          </span>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                  active
                    ? "bg-[#0A0A0A] text-white shadow-md shadow-black/10"
                    : "text-[#6B6B6B] hover:bg-[#F2F2F2] hover:text-[#0A0A0A]"
                )}
              >
                <item.icon
                  size={20}
                  className={cn(
                    "shrink-0 transition-colors",
                    active ? "text-white" : "text-[#9B9B9B] group-hover:text-[#0A0A0A]"
                  )}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      className="whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="px-3 pb-4 flex flex-col gap-1 border-t border-[#E8E8E8] pt-4">
          {bottomItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                  active
                    ? "bg-[#0A0A0A] text-white shadow-md shadow-black/10"
                    : "text-[#6B6B6B] hover:bg-[#F2F2F2] hover:text-[#0A0A0A]"
                )}
              >
                <item.icon
                  size={20}
                  className={cn(
                    "shrink-0 transition-colors",
                    active ? "text-white" : "text-[#9B9B9B] group-hover:text-[#0A0A0A]"
                  )}
                />
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
              </button>
            );
          })}

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#B0B0B0] hover:bg-red-50 hover:text-red-500 transition-all duration-200 group"
          >
            <LogOut size={20} className="shrink-0 text-[#B0B0B0] group-hover:text-red-500 transition-colors" />
            {!collapsed && <span className="whitespace-nowrap">Log out</span>}
          </button>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-[#E8E8E8] rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
        >
          {collapsed ? <ChevronRight size={12} className="text-[#6B6B6B]" /> : <ChevronLeft size={12} className="text-[#6B6B6B]" />}
        </button>
      </motion.aside>

      {/* Main content */}
      <motion.div
        animate={{ marginLeft: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="flex-1 flex flex-col min-h-screen"
      >
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-[#E8E8E8] flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-3 bg-[#F2F2F2] rounded-xl px-4 py-2 w-80">
            <Search size={16} className="text-[#9B9B9B]" />
            <input
              type="text"
              placeholder="Search anything..."
              className="bg-transparent text-sm text-[#0A0A0A] placeholder:text-[#B0B0B0] outline-none w-full font-body"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative w-9 h-9 rounded-xl bg-[#F2F2F2] flex items-center justify-center hover:bg-[#E8E8E8] transition-colors">
              <Bell size={16} className="text-[#6B6B6B]" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] flex items-center justify-center text-white text-sm font-semibold">
              J
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </motion.div>
    </div>
  );
};

export default DashboardLayout;
