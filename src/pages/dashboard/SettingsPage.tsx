import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Shield, DollarSign, Bell, CreditCard, FileText, Globe, Eye, EyeOff,
  Camera, Mail, Phone, MapPin, Clock, Languages, Building2, Key, Smartphone,
  Monitor, LogOut, AlertTriangle, Trash2, Download, ToggleLeft, ToggleRight,
  ChevronRight, CheckCircle2, Wallet,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};
const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

const tabs = [
  { id: "account", label: "Account", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "monetization", label: "Monetization", icon: DollarSign },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "billing", label: "Billing", icon: FileText },
] as const;

type TabId = typeof tabs[number]["id"];

const Toggle = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
  <button onClick={onToggle} className="relative w-10 h-5.5 flex items-center">
    <div className={`w-10 h-[22px] rounded-full transition-colors ${enabled ? "bg-[#0A0A0A]" : "bg-[#E8E8E8]"}`}>
      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${enabled ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
    </div>
  </button>
);

const InputField = ({ label, value, type = "text", placeholder }: { label: string; value: string; type?: string; placeholder?: string }) => (
  <div>
    <label className="text-xs font-body font-medium text-[#6B6B6B] mb-1.5 block">{label}</label>
    <input
      type={type}
      defaultValue={value}
      placeholder={placeholder}
      className="w-full bg-[#FAFAFA] border border-[#EFEFEF] rounded-xl px-4 py-2.5 text-sm font-body text-[#0A0A0A] placeholder:text-[#B0B0B0] focus:outline-none focus:ring-1 focus:ring-[#0A0A0A] transition-all"
    />
  </div>
);

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState<TabId>("account");
  const [toggles, setToggles] = useState({
    adsGlobal: true,
    bannerAds: true,
    nativeAds: false,
    interstitial: true,
    popunder: false,
    autoWithdraw: false,
    emailDownload: true,
    emailEarnings: true,
    emailSecurity: true,
    emailWeekly: false,
    emailPromo: false,
    pushEarnings: true,
    pushDownload: false,
    darkMode: false,
    autoSave: true,
    autoCopy: true,
    confirmDelete: true,
  });

  const toggle = (key: keyof typeof toggles) => setToggles((p) => ({ ...p, [key]: !p[key] }));

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-6">
      <motion.div variants={fadeUp}>
        <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Settings</h1>
        <p className="text-sm text-[#8A8A8A] mt-1 font-body">Manage your account and preferences.</p>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-56 shrink-0">
          <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-[#0A0A0A] text-white"
                    : "text-[#6B6B6B] hover:bg-[#F2F2F2] hover:text-[#0A0A0A]"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-5">
          {activeTab === "account" && (
            <>
              {/* Profile */}
              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-5 font-body">Profile Information</h3>
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-[#0A0A0A] flex items-center justify-center text-white text-2xl font-semibold">J</div>
                    <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border border-[#EFEFEF] rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                      <Camera size={12} className="text-[#6B6B6B]" />
                    </button>
                  </div>
                  <div className="flex-1 space-y-4 w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <InputField label="First Name" value="John" />
                      <InputField label="Last Name" value="Doe" />
                    </div>
                    <InputField label="Username" value="johndoe" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField label="Email" value="john@example.com" type="email" />
                  <InputField label="Phone" value="+1 (555) 123-4567" type="tel" />
                  <InputField label="Country" value="United States" />
                  <InputField label="Timezone" value="EST (UTC-5)" />
                </div>
                <div className="flex justify-end mt-6">
                  <button className="bg-[#0A0A0A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">Save Changes</button>
                </div>
              </div>

              {/* Public Page */}
              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-5 font-body">Public Profile</h3>
                <div className="space-y-4">
                  <InputField label="Display Name" value="John Doe" />
                  <div>
                    <label className="text-xs font-body font-medium text-[#6B6B6B] mb-1.5 block">Bio</label>
                    <textarea
                      defaultValue="Creator, developer, and digital enthusiast."
                      className="w-full bg-[#FAFAFA] border border-[#EFEFEF] rounded-xl px-4 py-2.5 text-sm font-body text-[#0A0A0A] placeholder:text-[#B0B0B0] focus:outline-none focus:ring-1 focus:ring-[#0A0A0A] transition-all resize-none h-20"
                    />
                  </div>
                  <InputField label="Website" value="https://johndoe.com" />
                </div>
              </div>

              {/* Danger Zone */}
              <div className="bg-white rounded-2xl border border-red-100 p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-red-600 mb-2 font-body flex items-center gap-2">
                  <AlertTriangle size={14} /> Danger Zone
                </h3>
                <p className="text-xs text-[#9B9B9B] mb-4 font-body">Irreversible actions. Proceed with caution.</p>
                <div className="flex flex-wrap gap-3">
                  <button className="inline-flex items-center gap-2 px-4 py-2 border border-[#EFEFEF] rounded-xl text-sm text-[#6B6B6B] hover:border-[#0A0A0A] transition-colors font-body">
                    <Download size={14} /> Export Data
                  </button>
                  <button className="inline-flex items-center gap-2 px-4 py-2 border border-red-200 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors font-body">
                    <Trash2 size={14} /> Delete Account
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === "security" && (
            <>
              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-5 font-body">Change Password</h3>
                <div className="space-y-4 max-w-md">
                  <InputField label="Current Password" value="" type="password" placeholder="••••••••" />
                  <InputField label="New Password" value="" type="password" placeholder="••••••••" />
                  <InputField label="Confirm New Password" value="" type="password" placeholder="••••••••" />
                  <button className="bg-[#0A0A0A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">Update Password</button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-2 font-body">Two-Factor Authentication</h3>
                <p className="text-xs text-[#9B9B9B] mb-5 font-body">Required for withdrawals. Add an extra layer of security.</p>
                <div className="space-y-3">
                  {[
                    { method: "Authenticator App", desc: "Use Google Authenticator or Authy", enabled: false },
                    { method: "Email OTP", desc: "Receive codes via email", enabled: true },
                  ].map((m) => (
                    <div key={m.method} className="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-[#0A0A0A] font-body">{m.method}</p>
                        <p className="text-xs text-[#9B9B9B] font-body">{m.desc}</p>
                      </div>
                      {m.enabled ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600"><CheckCircle2 size={14} /> Enabled</span>
                      ) : (
                        <button className="text-xs font-medium text-[#0A0A0A] border border-[#EFEFEF] px-3 py-1.5 rounded-lg hover:bg-[#F2F2F2] transition-colors">Enable</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-2 font-body">Active Sessions</h3>
                <p className="text-xs text-[#9B9B9B] mb-4 font-body">Devices currently logged in</p>
                <div className="space-y-3">
                  {[
                    { device: "Chrome on macOS", location: "New York, US", current: true, icon: Monitor },
                    { device: "Safari on iPhone", location: "New York, US", current: false, icon: Smartphone },
                  ].map((s) => (
                    <div key={s.device} className="flex items-center gap-3 p-4 bg-[#FAFAFA] rounded-xl">
                      <s.icon size={18} className="text-[#6B6B6B]" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#0A0A0A] font-body">
                          {s.device}
                          {s.current && <span className="ml-2 inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-600">Current</span>}
                        </p>
                        <p className="text-xs text-[#9B9B9B] font-body">{s.location}</p>
                      </div>
                      {!s.current && (
                        <button className="text-xs text-red-500 hover:underline font-body">Revoke</button>
                      )}
                    </div>
                  ))}
                </div>
                <button className="mt-4 text-xs font-medium text-red-500 flex items-center gap-1 hover:underline font-body">
                  <LogOut size={12} /> Log out all other devices
                </button>
              </div>
            </>
          )}

          {activeTab === "monetization" && (
            <>
              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">Global Ad Controls</h3>
                    <p className="text-xs text-[#9B9B9B] font-body mt-1">Enable or disable ads across all content</p>
                  </div>
                  <Toggle enabled={toggles.adsGlobal} onToggle={() => toggle("adsGlobal")} />
                </div>
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-5">
                  <p className="text-xs text-amber-800 font-body">
                    Ads only appear on <strong>file download pages</strong> and <strong>bio pages</strong>. Links and QR codes drive traffic only.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-5 font-body">Ad Format Selection</h3>
                <div className="space-y-3">
                  {[
                    { key: "bannerAds" as const, label: "Banner Ads", desc: "Standard display banners" },
                    { key: "nativeAds" as const, label: "Native Ads", desc: "Blends with content naturally" },
                    { key: "interstitial" as const, label: "Interstitial", desc: "Full-screen between actions" },
                    { key: "popunder" as const, label: "Pop-under", desc: "Opens behind current window" },
                  ].map((ad) => (
                    <div key={ad.key} className="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-[#0A0A0A] font-body">{ad.label}</p>
                        <p className="text-xs text-[#9B9B9B] font-body">{ad.desc}</p>
                      </div>
                      <Toggle enabled={toggles[ad.key]} onToggle={() => toggle(ad.key)} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-2 font-body">Earnings Controls</h3>
                <p className="text-xs text-[#9B9B9B] mb-5 font-body">Configure payout preferences</p>
                <div className="space-y-4 max-w-md">
                  <InputField label="Minimum Payout Threshold" value="$50.00" />
                  <div className="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-[#0A0A0A] font-body">Auto-withdraw on threshold</p>
                      <p className="text-xs text-[#9B9B9B] font-body">Automatically withdraw when balance reaches threshold</p>
                    </div>
                    <Toggle enabled={toggles.autoWithdraw} onToggle={() => toggle("autoWithdraw")} />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "notifications" && (
            <>
              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-5 font-body">Email Notifications</h3>
                <div className="space-y-3">
                  {[
                    { key: "emailDownload" as const, label: "New Downloads", desc: "When someone downloads your file" },
                    { key: "emailEarnings" as const, label: "Earnings Updates", desc: "Daily earnings summary" },
                    { key: "emailSecurity" as const, label: "Security Alerts", desc: "New logins and suspicious activity" },
                    { key: "emailWeekly" as const, label: "Weekly Summary", desc: "Performance report every Monday" },
                    { key: "emailPromo" as const, label: "Promotional Updates", desc: "New features and announcements" },
                  ].map((n) => (
                    <div key={n.key} className="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-[#0A0A0A] font-body">{n.label}</p>
                        <p className="text-xs text-[#9B9B9B] font-body">{n.desc}</p>
                      </div>
                      <Toggle enabled={toggles[n.key]} onToggle={() => toggle(n.key)} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-5 font-body">Push Notifications</h3>
                <div className="space-y-3">
                  {[
                    { key: "pushEarnings" as const, label: "Earnings Milestones", desc: "Get notified when you hit earnings goals" },
                    { key: "pushDownload" as const, label: "Download Milestones", desc: "100, 500, 1000 downloads, etc." },
                  ].map((n) => (
                    <div key={n.key} className="flex items-center justify-between p-4 bg-[#FAFAFA] rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-[#0A0A0A] font-body">{n.label}</p>
                        <p className="text-xs text-[#9B9B9B] font-body">{n.desc}</p>
                      </div>
                      <Toggle enabled={toggles[n.key]} onToggle={() => toggle(n.key)} />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "payments" && (
            <>
              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-2 font-body">Payment Methods</h3>
                <p className="text-xs text-[#9B9B9B] mb-5 font-body">Manage how you receive payouts</p>
                <div className="space-y-3">
                  {[
                    { method: "PayPal", detail: "john@example.com", icon: CreditCard, primary: true },
                    { method: "Bank Transfer", detail: "****4821", icon: Building2, primary: false },
                  ].map((m) => (
                    <div key={m.method} className="flex items-center gap-4 p-4 bg-[#FAFAFA] rounded-xl">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#EFEFEF] flex items-center justify-center">
                        <m.icon size={16} className="text-[#6B6B6B]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#0A0A0A] font-body">{m.method}</p>
                        <p className="text-xs text-[#9B9B9B] font-body">{m.detail}</p>
                      </div>
                      {m.primary && (
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">Primary</span>
                      )}
                      <button className="text-xs text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors font-body">Edit</button>
                    </div>
                  ))}
                </div>
                <button className="mt-4 text-sm font-medium text-[#0A0A0A] border border-[#EFEFEF] px-4 py-2 rounded-xl hover:bg-[#F2F2F2] transition-colors font-body">
                  + Add Payment Method
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-5 font-body">Payout Schedule</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {["Daily", "Weekly", "Monthly"].map((s) => (
                    <button
                      key={s}
                      className={`p-4 rounded-xl border text-sm font-medium text-center transition-all ${
                        s === "Monthly"
                          ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                          : "border-[#EFEFEF] text-[#6B6B6B] hover:border-[#0A0A0A]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "billing" && (
            <>
              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0A0A0A] font-body">Current Plan</h3>
                    <p className="text-xs text-[#9B9B9B] font-body mt-1">You're on the Pro plan</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-[#0A0A0A] font-body">$9.99</span>
                    <span className="text-xs text-[#9B9B9B] font-body">/month</span>
                  </div>
                </div>
                <div className="bg-[#FAFAFA] rounded-xl p-4 mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#9B9B9B] font-body">Renewal Date</span>
                    <span className="text-xs font-medium text-[#0A0A0A] font-body">March 15, 2026</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#9B9B9B] font-body">Payment Method</span>
                    <span className="text-xs font-medium text-[#0A0A0A] font-body">Visa ****4242</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="bg-[#0A0A0A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">
                    Upgrade Plan
                  </button>
                  <button className="border border-[#EFEFEF] text-[#6B6B6B] px-5 py-2.5 rounded-xl text-sm font-medium hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors">
                    Cancel Subscription
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-5 font-body">Usage This Month</h3>
                <div className="space-y-4">
                  {[
                    { label: "File Uploads", used: 42, limit: 100 },
                    { label: "Pages Created", used: 8, limit: 25 },
                    { label: "Short Links", used: 186, limit: 500 },
                    { label: "QR Codes", used: 24, limit: 100 },
                  ].map((u) => (
                    <div key={u.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm text-[#0A0A0A] font-body">{u.label}</span>
                        <span className="text-xs text-[#9B9B9B] font-body">{u.used} / {u.limit}</span>
                      </div>
                      <div className="h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0A0A0A] rounded-full transition-all"
                          style={{ width: `${(u.used / u.limit) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#EFEFEF] p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-2 font-body">Invoices</h3>
                <p className="text-xs text-[#9B9B9B] mb-4 font-body">Download past invoices</p>
                <div className="space-y-2">
                  {[
                    { date: "Feb 15, 2026", amount: "$9.99" },
                    { date: "Jan 15, 2026", amount: "$9.99" },
                    { date: "Dec 15, 2025", amount: "$9.99" },
                  ].map((inv) => (
                    <div key={inv.date} className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl">
                      <div className="flex items-center gap-3">
                        <FileText size={14} className="text-[#9B9B9B]" />
                        <span className="text-sm text-[#0A0A0A] font-body">{inv.date}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-[#0A0A0A] font-body">{inv.amount}</span>
                        <button className="text-xs text-blue-600 hover:underline font-body">Download</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SettingsPage;
