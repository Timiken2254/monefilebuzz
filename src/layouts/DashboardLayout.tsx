import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Link2,
  FileUp,
  Globe,
  QrCode,
  DollarSign,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Links", icon: Link2, path: "/dashboard/links" },
  { label: "Files", icon: FileUp, path: "/dashboard/files" },
  { label: "Pages", icon: Globe, path: "/dashboard/pages" },
  { label: "QR Codes", icon: QrCode, path: "/dashboard/qr-codes" },
  { label: "Analytics", icon: BarChart3, path: "/dashboard/analytics" },
  { label: "Earnings", icon: DollarSign, path: "/dashboard/earnings" },
];

const bottomItems = [
  { label: "Settings", icon: Settings, path: "/dashboard/settings" },
];

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === "/dashboard") return location.pathname === "/dashboard";
    return location.pathname.startsWith(path);
  };

  const handleNav = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-[#E8E8E8] shrink-0">
        <span className="font-display text-xl font-semibold text-[#0A0A0A] tracking-tight">
          {!mobile && collapsed ? "M" : "Monefile"}
        </span>
        {mobile && (
          <button onClick={() => setMobileOpen(false)} className="ml-auto p-1">
            <X size={20} className="text-[#6B6B6B]" />
          </button>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-3 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.label}
              onClick={() => handleNav(item.path)}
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
              {(mobile || !collapsed) && (
                <span className="whitespace-nowrap">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-3 pb-4 flex flex-col gap-1 border-t border-[#E8E8E8] pt-4 shrink-0">
        {bottomItems.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.label}
              onClick={() => handleNav(item.path)}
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
              {(mobile || !collapsed) && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          );
        })}

        <button
          onClick={() => handleNav("/")}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#B0B0B0] hover:bg-red-50 hover:text-red-500 transition-all duration-200 group"
        >
          <LogOut size={20} className="shrink-0 text-[#B0B0B0] group-hover:text-red-500 transition-colors" />
          {(mobile || !collapsed) && <span className="whitespace-nowrap">Log out</span>}
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex w-full bg-[#F8F8F8]">
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden lg:flex fixed top-0 left-0 h-screen bg-white border-r border-[#E8E8E8] flex-col z-40"
      >
        <SidebarContent />

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-[#E8E8E8] rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
        >
          {collapsed ? <ChevronRight size={12} className="text-[#6B6B6B]" /> : <ChevronLeft size={12} className="text-[#6B6B6B]" />}
        </button>
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 left-0 h-screen w-[280px] bg-white border-r border-[#E8E8E8] flex flex-col z-50 lg:hidden"
            >
              <SidebarContent mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div
        className={cn(
          "flex-1 flex flex-col min-h-screen transition-all duration-300",
          "lg:ml-[260px]",
          collapsed && "lg:ml-[72px]"
        )}
      >
        {/* Top bar */}
        <header className="h-14 sm:h-16 bg-white border-b border-[#E8E8E8] flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-[#F2F2F2] transition-colors"
          >
            <Menu size={20} className="text-[#6B6B6B]" />
          </button>

          <div className="hidden sm:flex items-center gap-3 bg-[#F2F2F2] rounded-xl px-4 py-2 w-64 lg:w-80">
            <Search size={16} className="text-[#9B9B9B]" />
            <input
              type="text"
              placeholder="Search anything..."
              className="bg-transparent text-sm text-[#0A0A0A] placeholder:text-[#B0B0B0] outline-none w-full font-body"
            />
          </div>

          {/* Mobile search */}
          <button className="sm:hidden p-2 rounded-xl hover:bg-[#F2F2F2] transition-colors">
            <Search size={18} className="text-[#6B6B6B]" />
          </button>

          <div className="flex items-center gap-3 sm:gap-4">
            <button className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#F2F2F2] flex items-center justify-center hover:bg-[#E8E8E8] transition-colors">
              <Bell size={16} className="text-[#6B6B6B]" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#0A0A0A] flex items-center justify-center text-white text-sm font-semibold">
              J
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
