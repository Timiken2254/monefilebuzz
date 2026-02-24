import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Shield, DollarSign, Bell, CreditCard, FileText, Globe,
  Camera, Building2, Key, Smartphone, Monitor, LogOut, AlertTriangle,
  Trash2, Download, CheckCircle2, ChevronRight, Settings, Palette,
  Code, Users, Zap, ArrowRight, Lock, Mail, ExternalLink,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };

const tabs = [
  { id: "account", label: "Account", icon: User, desc: "Profile & identity" },
  { id: "security", label: "Security", icon: Shield, desc: "Password & 2FA" },
  { id: "monetization", label: "Monetization", icon: DollarSign, desc: "Ads & earnings" },
  { id: "notifications", label: "Notifications", icon: Bell, desc: "Email & push" },
  { id: "payments", label: "Payments", icon: CreditCard, desc: "Payout methods" },
  { id: "billing", label: "Billing & Plans", icon: FileText, desc: "Subscription & usage" },
  { id: "preferences", label: "Preferences", icon: Palette, desc: "UI & behavior" },
  { id: "api", label: "API & Developers", icon: Code, desc: "Keys & webhooks" },
] as const;

type TabId = typeof tabs[number]["id"];

const Toggle = ({ enabled, onToggle, size = "default" }: { enabled: boolean; onToggle: () => void; size?: "default" | "sm" }) => {
  const w = size === "sm" ? "w-8" : "w-10";
  const h = size === "sm" ? "h-[18px]" : "h-[22px]";
  const dot = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  const onPos = size === "sm" ? "translate-x-[16px]" : "translate-x-[22px]";
  return (
    <button onClick={onToggle} className={`relative ${w} flex items-center`}>
      <div className={`${w} ${h} rounded-full transition-colors ${enabled ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
        <div className={`${dot} bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${enabled ? onPos : "translate-x-[3px]"}`} />
      </div>
    </button>
  );
};

const InputField = ({ label, value, type = "text", placeholder, helper }: { label: string; value: string; type?: string; placeholder?: string; helper?: string }) => (
  <div>
    <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">{label}</label>
    <input
      type={type}
      defaultValue={value}
      placeholder={placeholder}
      className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all"
    />
    {helper && <p className="text-[10px] text-[#B0B0B0] mt-1">{helper}</p>}
  </div>
);

const SectionCard = ({ title, description, badge, children }: { title: string; description?: string; badge?: string; children: React.ReactNode }) => (
  <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-[#ECECEC] shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
    <div className="px-6 py-5 border-b border-[#F5F5F5]">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-[#0A0A0A]">{title}</h3>
        {badge && <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F0F0F0] text-[#6B6B6B] uppercase tracking-wider">{badge}</span>}
      </div>
      {description && <p className="text-xs text-[#9B9B9B] mt-1">{description}</p>}
    </div>
    <div className="px-6 py-5">{children}</div>
  </motion.div>
);

const ToggleRow = ({ label, desc, enabled, onToggle }: { label: string; desc: string; enabled: boolean; onToggle: () => void }) => (
  <div className="flex items-center justify-between py-3 border-b border-[#F5F5F5] last:border-0">
    <div>
      <p className="text-sm font-medium text-[#0A0A0A]">{label}</p>
      <p className="text-xs text-[#9B9B9B]">{desc}</p>
    </div>
    <Toggle enabled={enabled} onToggle={onToggle} />
  </div>
);

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState<TabId>("account");
  const [toggles, setToggles] = useState({
    adsGlobal: true, bannerAds: true, nativeAds: false, interstitial: true, popunder: false,
    autoWithdraw: false,
    emailDownload: true, emailEarnings: true, emailSecurity: true, emailWeekly: false, emailPromo: false,
    pushEarnings: true, pushDownload: false,
    darkMode: false, autoSave: true, autoCopy: true, confirmDelete: true, compactView: false,
  });
  const toggle = (key: keyof typeof toggles) => setToggles((p) => ({ ...p, [key]: !p[key] }));

  const activeTabData = tabs.find((t) => t.id === activeTab)!;

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div variants={fadeUp} className="mb-8">
        <div className="flex items-center gap-2 text-xs text-[#B0B0B0] mb-3">
          <Settings size={12} />
          <span>Settings</span>
          <ChevronRight size={10} />
          <span className="text-[#0A0A0A] font-medium">{activeTabData.label}</span>
        </div>
        <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Settings</h1>
        <p className="text-sm text-[#8A8A8A] mt-1">Manage your account, security, and preferences.</p>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-60 shrink-0">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:sticky lg:top-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-[#0A0A0A] text-white shadow-md"
                    : "text-[#6B6B6B] hover:bg-[#F7F7F7] hover:text-[#0A0A0A]"
                }`}
              >
                <tab.icon size={16} className="shrink-0" />
                <div className="hidden lg:block">
                  <p className="text-sm font-medium leading-tight">{tab.label}</p>
                  <p className={`text-[10px] leading-tight mt-0.5 ${activeTab === tab.id ? "text-white/60" : "text-[#B0B0B0] group-hover:text-[#9B9B9B]"}`}>{tab.desc}</p>
                </div>
                <span className="lg:hidden text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {activeTab === "account" && (
                <>
                  <SectionCard title="Profile Information" description="Your personal details and identity">
                    <div className="flex flex-col sm:flex-row items-start gap-6 mb-6">
                      <div className="relative group">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0A0A0A] to-[#333] flex items-center justify-center text-white text-2xl font-semibold shadow-lg">J</div>
                        <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border border-[#E8E8E8] rounded-lg flex items-center justify-center shadow-sm hover:shadow-md hover:scale-105 transition-all">
                          <Camera size={12} className="text-[#6B6B6B]" />
                        </button>
                      </div>
                      <div className="flex-1 space-y-4 w-full">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <InputField label="First Name" value="John" />
                          <InputField label="Last Name" value="Doe" />
                        </div>
                        <InputField label="Username" value="johndoe" helper="monefile.com/@johndoe" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <InputField label="Email" value="john@example.com" type="email" />
                      <InputField label="Phone" value="+1 (555) 123-4567" type="tel" />
                      <InputField label="Country" value="United States" />
                      <InputField label="Timezone" value="EST (UTC-5)" />
                    </div>
                    <div className="flex justify-end mt-6 pt-4 border-t border-[#F5F5F5]">
                      <button className="bg-[#0A0A0A] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm">Save Changes</button>
                    </div>
                  </SectionCard>

                  <SectionCard title="Public Profile" description="Visible on your bio pages">
                    <div className="space-y-4">
                      <InputField label="Display Name" value="John Doe" />
                      <div>
                        <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Bio</label>
                        <textarea
                          defaultValue="Creator, developer, and digital enthusiast."
                          className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all resize-none h-20"
                        />
                      </div>
                      <InputField label="Website" value="https://johndoe.com" />
                    </div>
                  </SectionCard>

                  <SectionCard title="Danger Zone">
                    <p className="text-xs text-[#B0B0B0] mb-4">These actions are irreversible. Proceed with caution.</p>
                    <div className="flex flex-wrap gap-3">
                      <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E8E8E8] rounded-xl text-sm text-[#6B6B6B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-all">
                        <Download size={14} /> Export Data
                      </button>
                      <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-red-200 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all">
                        <Trash2 size={14} /> Delete Account
                      </button>
                    </div>
                  </SectionCard>
                </>
              )}

              {activeTab === "security" && (
                <>
                  <SectionCard title="Password" description="Update your password regularly for better security">
                    <div className="space-y-4 max-w-md">
                      <InputField label="Current Password" value="" type="password" placeholder="••••••••" />
                      <InputField label="New Password" value="" type="password" placeholder="••••••••" />
                      <InputField label="Confirm New Password" value="" type="password" placeholder="••••••••" />
                      <button className="bg-[#0A0A0A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm">Update Password</button>
                    </div>
                  </SectionCard>

                  <SectionCard title="Two-Factor Authentication" badge="Recommended" description="Required for payouts. Add an extra security layer.">
                    <div className="space-y-3">
                      {[
                        { method: "Authenticator App", desc: "Google Authenticator or Authy", enabled: false, icon: Smartphone },
                        { method: "Email OTP", desc: "Verification codes via email", enabled: true, icon: Mail },
                      ].map((m) => (
                        <div key={m.method} className="flex items-center gap-4 p-4 rounded-xl border border-[#F0F0F0] hover:border-[#E0E0E0] transition-colors">
                          <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] flex items-center justify-center">
                            <m.icon size={18} className="text-[#6B6B6B]" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[#0A0A0A]">{m.method}</p>
                            <p className="text-xs text-[#9B9B9B]">{m.desc}</p>
                          </div>
                          {m.enabled ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full"><CheckCircle2 size={12} /> Active</span>
                          ) : (
                            <button className="text-xs font-semibold text-[#0A0A0A] border border-[#E0E0E0] px-4 py-2 rounded-xl hover:bg-[#F7F7F7] transition-colors">Setup</button>
                          )}
                        </div>
                      ))}
                    </div>
                  </SectionCard>

                  <SectionCard title="Active Sessions" description="Devices currently logged into your account">
                    <div className="space-y-3">
                      {[
                        { device: "Chrome on macOS", location: "New York, US", time: "Active now", current: true, icon: Monitor },
                        { device: "Safari on iPhone", location: "New York, US", time: "2 hours ago", current: false, icon: Smartphone },
                      ].map((s) => (
                        <div key={s.device} className="flex items-center gap-4 p-4 rounded-xl border border-[#F0F0F0]">
                          <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] flex items-center justify-center">
                            <s.icon size={18} className="text-[#6B6B6B]" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[#0A0A0A]">
                              {s.device}
                              {s.current && <span className="ml-2 inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600">This device</span>}
                            </p>
                            <p className="text-xs text-[#9B9B9B]">{s.location} · {s.time}</p>
                          </div>
                          {!s.current && (
                            <button className="text-xs text-red-500 font-medium hover:underline">Revoke</button>
                          )}
                        </div>
                      ))}
                    </div>
                    <button className="mt-4 text-xs font-medium text-red-500 flex items-center gap-1.5 hover:underline">
                      <LogOut size={12} /> Log out all other devices
                    </button>
                  </SectionCard>
                </>
              )}

              {activeTab === "monetization" && (
                <>
                  {/* Status Banner */}
                  <div className="bg-gradient-to-r from-[#0A0A0A] to-[#333] rounded-2xl p-6 text-white">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-white/50 uppercase tracking-wider mb-1">Monetization Status</p>
                        <p className="text-lg font-semibold">{toggles.adsGlobal ? "Active" : "Disabled"}</p>
                        <p className="text-xs text-white/60 mt-1">Ads appear on file download pages & bio pages only</p>
                      </div>
                      <Toggle enabled={toggles.adsGlobal} onToggle={() => toggle("adsGlobal")} />
                    </div>
                  </div>

                  <SectionCard title="Ad Formats" description="Choose which ad formats to display on your content">
                    <div className="space-y-0">
                      <ToggleRow label="Banner Ads" desc="Standard display banners on pages" enabled={toggles.bannerAds} onToggle={() => toggle("bannerAds")} />
                      <ToggleRow label="Native Ads" desc="Blends with content naturally" enabled={toggles.nativeAds} onToggle={() => toggle("nativeAds")} />
                      <ToggleRow label="Interstitial" desc="Full-screen between page actions" enabled={toggles.interstitial} onToggle={() => toggle("interstitial")} />
                      <ToggleRow label="Pop-under" desc="Opens behind current window" enabled={toggles.popunder} onToggle={() => toggle("popunder")} />
                    </div>
                  </SectionCard>

                  <SectionCard title="Earnings Controls" description="Configure your payout preferences">
                    <div className="space-y-4 max-w-md">
                      <InputField label="Minimum Payout Threshold" value="$50.00" helper="Minimum balance required to request a withdrawal" />
                      <ToggleRow label="Auto-withdraw" desc="Automatically withdraw when balance reaches threshold" enabled={toggles.autoWithdraw} onToggle={() => toggle("autoWithdraw")} />
                    </div>
                  </SectionCard>

                  <div className="bg-amber-50/80 border border-amber-200/50 rounded-2xl px-5 py-4">
                    <div className="flex items-start gap-3">
                      <Zap size={16} className="text-amber-600 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-amber-800 mb-0.5">How earnings work</p>
                        <p className="text-xs text-amber-700 leading-relaxed">
                          You earn based on engagement quality, visitor location, and content type. Rates are calculated per 1,000 downloads (files) or per 1,000 views (pages). Links and QR codes only drive traffic.
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "notifications" && (
                <>
                  <SectionCard title="Email Notifications" description="Control what gets sent to your inbox">
                    <div className="space-y-0">
                      <ToggleRow label="New Downloads" desc="When someone downloads your file" enabled={toggles.emailDownload} onToggle={() => toggle("emailDownload")} />
                      <ToggleRow label="Earnings Updates" desc="Daily earnings summary" enabled={toggles.emailEarnings} onToggle={() => toggle("emailEarnings")} />
                      <ToggleRow label="Security Alerts" desc="New logins and suspicious activity" enabled={toggles.emailSecurity} onToggle={() => toggle("emailSecurity")} />
                      <ToggleRow label="Weekly Summary" desc="Performance report every Monday" enabled={toggles.emailWeekly} onToggle={() => toggle("emailWeekly")} />
                      <ToggleRow label="Product Updates" desc="New features and announcements" enabled={toggles.emailPromo} onToggle={() => toggle("emailPromo")} />
                    </div>
                  </SectionCard>

                  <SectionCard title="Push Notifications" description="Browser & mobile notifications">
                    <div className="space-y-0">
                      <ToggleRow label="Earnings Milestones" desc="Get notified when you hit earnings goals" enabled={toggles.pushEarnings} onToggle={() => toggle("pushEarnings")} />
                      <ToggleRow label="Download Milestones" desc="100, 500, 1000 downloads, etc." enabled={toggles.pushDownload} onToggle={() => toggle("pushDownload")} />
                    </div>
                  </SectionCard>
                </>
              )}

              {activeTab === "payments" && (
                <>
                  <SectionCard title="Payment Methods" description="Manage how you receive payouts">
                    <div className="space-y-3">
                      {[
                        { method: "PayPal", detail: "john@example.com", icon: CreditCard, primary: true },
                        { method: "Bank Transfer", detail: "****4821", icon: Building2, primary: false },
                      ].map((m) => (
                        <div key={m.method} className="flex items-center gap-4 p-4 rounded-xl border border-[#F0F0F0] hover:border-[#E0E0E0] transition-colors">
                          <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] flex items-center justify-center">
                            <m.icon size={16} className="text-[#6B6B6B]" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[#0A0A0A]">{m.method}</p>
                            <p className="text-xs text-[#9B9B9B]">{m.detail}</p>
                          </div>
                          {m.primary && (
                            <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 uppercase tracking-wider">Primary</span>
                          )}
                          <button className="text-xs text-[#6B6B6B] hover:text-[#0A0A0A] font-medium transition-colors">Edit</button>
                        </div>
                      ))}
                    </div>
                    <button className="mt-4 text-sm font-semibold text-[#0A0A0A] border border-dashed border-[#D0D0D0] px-4 py-2.5 rounded-xl hover:bg-[#F7F7F7] hover:border-[#0A0A0A] transition-all w-full">
                      + Add Payment Method
                    </button>
                  </SectionCard>

                  <SectionCard title="Payout Schedule" description="Choose how often you receive payouts">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { label: "Daily", desc: "Every 24 hours" },
                        { label: "Weekly", desc: "Every Monday" },
                        { label: "Monthly", desc: "1st of each month" },
                      ].map((s) => (
                        <button
                          key={s.label}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            s.label === "Monthly"
                              ? "border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-md"
                              : "border-[#E8E8E8] text-[#6B6B6B] hover:border-[#0A0A0A]"
                          }`}
                        >
                          <p className="text-sm font-semibold">{s.label}</p>
                          <p className={`text-xs mt-0.5 ${s.label === "Monthly" ? "text-white/60" : "text-[#B0B0B0]"}`}>{s.desc}</p>
                        </button>
                      ))}
                    </div>
                  </SectionCard>

                  <SectionCard title="Payout History" description="Recent withdrawal transactions">
                    <div className="space-y-2">
                      {[
                        { date: "Feb 1, 2026", amount: "$124.50", status: "Completed", method: "PayPal" },
                        { date: "Jan 1, 2026", amount: "$89.20", status: "Completed", method: "PayPal" },
                        { date: "Dec 1, 2025", amount: "$67.80", status: "Completed", method: "Bank" },
                      ].map((p) => (
                        <div key={p.date} className="flex items-center justify-between p-3 rounded-xl border border-[#F0F0F0]">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-400" />
                            <div>
                              <p className="text-sm text-[#0A0A0A] font-medium">{p.date}</p>
                              <p className="text-xs text-[#B0B0B0]">{p.method}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-[#0A0A0A]">{p.amount}</p>
                            <p className="text-[10px] text-emerald-600 font-medium">{p.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SectionCard>
                </>
              )}

              {activeTab === "billing" && (
                <>
                  {/* Plan Card */}
                  <div className="bg-gradient-to-br from-[#0A0A0A] to-[#2A2A2A] rounded-2xl p-6 text-white shadow-xl">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-white/40 uppercase tracking-wider mb-1">Current Plan</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold">Pro</span>
                          <span className="text-white/40">·</span>
                          <span className="text-lg font-semibold">$9.99<span className="text-sm font-normal text-white/50">/mo</span></span>
                        </div>
                        <p className="text-xs text-white/50 mt-1">Renews March 15, 2026 · Visa ****4242</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="bg-white text-[#0A0A0A] px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/90 transition-colors">
                          Upgrade
                        </button>
                        <button className="border border-white/20 text-white/70 px-4 py-2.5 rounded-xl text-sm hover:bg-white/10 transition-colors">
                          Manage
                        </button>
                      </div>
                    </div>
                  </div>

                  <SectionCard title="Usage This Period" description="Resource consumption for current billing cycle">
                    <div className="space-y-5">
                      {[
                        { label: "File Uploads", used: 42, limit: 100, color: "bg-[#0A0A0A]" },
                        { label: "Pages Created", used: 8, limit: 25, color: "bg-blue-500" },
                        { label: "Short Links", used: 186, limit: 500, color: "bg-violet-500" },
                        { label: "QR Codes", used: 24, limit: 100, color: "bg-emerald-500" },
                      ].map((u) => (
                        <div key={u.label}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-[#0A0A0A]">{u.label}</span>
                            <span className="text-xs text-[#9B9B9B] font-mono">{u.used} / {u.limit}</span>
                          </div>
                          <div className="h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                            <div className={`h-full ${u.color} rounded-full transition-all`} style={{ width: `${(u.used / u.limit) * 100}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </SectionCard>

                  <SectionCard title="Invoices" description="Download past invoices and receipts">
                    <div className="space-y-2">
                      {[
                        { date: "Feb 15, 2026", amount: "$9.99" },
                        { date: "Jan 15, 2026", amount: "$9.99" },
                        { date: "Dec 15, 2025", amount: "$9.99" },
                      ].map((inv) => (
                        <div key={inv.date} className="flex items-center justify-between p-3 rounded-xl border border-[#F0F0F0] hover:border-[#E0E0E0] transition-colors">
                          <div className="flex items-center gap-3">
                            <FileText size={14} className="text-[#B0B0B0]" />
                            <span className="text-sm text-[#0A0A0A]">{inv.date}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-[#0A0A0A]">{inv.amount}</span>
                            <button className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1">
                              <Download size={10} /> PDF
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SectionCard>
                </>
              )}

              {activeTab === "preferences" && (
                <>
                  <SectionCard title="Appearance" description="Customize how Monefile looks">
                    <div className="space-y-0">
                      <ToggleRow label="Dark Mode" desc="Switch to dark color scheme" enabled={toggles.darkMode} onToggle={() => toggle("darkMode")} />
                      <ToggleRow label="Compact View" desc="Reduce spacing for denser layouts" enabled={toggles.compactView} onToggle={() => toggle("compactView")} />
                    </div>
                  </SectionCard>

                  <SectionCard title="Behavior" description="Default actions and confirmations">
                    <div className="space-y-0">
                      <ToggleRow label="Auto-save" desc="Automatically save changes as you edit" enabled={toggles.autoSave} onToggle={() => toggle("autoSave")} />
                      <ToggleRow label="Auto-copy links" desc="Copy links to clipboard on creation" enabled={toggles.autoCopy} onToggle={() => toggle("autoCopy")} />
                      <ToggleRow label="Confirm deletions" desc="Show confirmation dialog before deleting" enabled={toggles.confirmDelete} onToggle={() => toggle("confirmDelete")} />
                    </div>
                  </SectionCard>
                </>
              )}

              {activeTab === "api" && (
                <>
                  <SectionCard title="API Keys" badge="Business" description="Manage your API access tokens">
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 p-4 rounded-xl border border-[#F0F0F0]">
                        <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] flex items-center justify-center">
                          <Key size={16} className="text-[#6B6B6B]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#0A0A0A]">Production Key</p>
                          <p className="text-xs text-[#B0B0B0] font-mono truncate">mnf_live_••••••••••••••••k8xj</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="text-xs text-[#6B6B6B] font-medium hover:text-[#0A0A0A] border border-[#E8E8E8] px-3 py-1.5 rounded-lg transition-colors">Copy</button>
                          <button className="text-xs text-red-500 font-medium hover:text-red-600 border border-red-100 px-3 py-1.5 rounded-lg transition-colors">Revoke</button>
                        </div>
                      </div>
                    </div>
                    <button className="mt-4 text-sm font-semibold text-[#0A0A0A] border border-dashed border-[#D0D0D0] px-4 py-2.5 rounded-xl hover:bg-[#F7F7F7] hover:border-[#0A0A0A] transition-all w-full">
                      + Generate New Key
                    </button>
                  </SectionCard>

                  <SectionCard title="Webhooks" badge="Business" description="Receive real-time event notifications">
                    <div className="text-center py-8">
                      <div className="w-12 h-12 rounded-2xl bg-[#F7F7F7] flex items-center justify-center mx-auto mb-3">
                        <Globe size={20} className="text-[#B0B0B0]" />
                      </div>
                      <p className="text-sm font-medium text-[#0A0A0A] mb-1">No webhooks configured</p>
                      <p className="text-xs text-[#B0B0B0] mb-4">Send event data to your own endpoints</p>
                      <button className="text-sm font-semibold text-white bg-[#0A0A0A] px-5 py-2.5 rounded-xl hover:bg-[#2A2A2A] transition-colors shadow-sm">
                        Add Webhook
                      </button>
                    </div>
                  </SectionCard>

                  <div className="bg-[#F7F7F7] rounded-2xl px-5 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ExternalLink size={14} className="text-[#9B9B9B]" />
                      <div>
                        <p className="text-xs font-semibold text-[#0A0A0A]">API Documentation</p>
                        <p className="text-[10px] text-[#B0B0B0]">Full reference and examples</p>
                      </div>
                    </div>
                    <button className="text-xs font-medium text-[#0A0A0A] flex items-center gap-1 hover:underline">
                      View Docs <ArrowRight size={10} />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SettingsPage;
