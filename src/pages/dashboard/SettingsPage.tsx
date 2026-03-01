import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Shield, DollarSign, Bell, CreditCard, FileText, Globe,
  Camera, Building2, Key, Smartphone, Monitor, LogOut, 
  Trash2, Download, CheckCircle2, ChevronRight, Settings, Palette,
  Code, Zap, ArrowRight, Mail, ExternalLink,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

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

const Toggle = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
  <button onClick={onToggle} className="relative w-10 flex items-center">
    <div className={`w-10 h-[22px] rounded-full transition-colors ${enabled ? "bg-[#0A0A0A]" : "bg-[#E0E0E0]"}`}>
      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-[3px] ${enabled ? "translate-x-[22px]" : "translate-x-[3px]"}`} />
    </div>
  </button>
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
    <div><p className="text-sm font-medium text-[#0A0A0A]">{label}</p><p className="text-xs text-[#9B9B9B]">{desc}</p></div>
    <Toggle enabled={enabled} onToggle={onToggle} />
  </div>
);

const SettingsPage = () => {
  const { user, profile, refreshProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>("account");

  // Form state initialized from profile
  const [firstName, setFirstName] = useState(profile?.first_name || "");
  const [lastName, setLastName] = useState(profile?.last_name || "");
  const [username, setUsername] = useState(profile?.username || "");
  const [displayName, setDisplayName] = useState(profile?.display_name || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [website, setWebsite] = useState(profile?.website || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [country, setCountry] = useState(profile?.country || "");
  const [timezone, setTimezone] = useState(profile?.timezone || "");
  const [saving, setSaving] = useState(false);

  // Password state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [toggles, setToggles] = useState({
    adsGlobal: true, bannerAds: true, nativeAds: false, interstitial: true, popunder: false,
    autoWithdraw: false,
    emailDownload: true, emailEarnings: true, emailSecurity: true, emailWeekly: false, emailPromo: false,
    pushEarnings: true, pushDownload: false,
    darkMode: false, autoSave: true, autoCopy: true, confirmDelete: true, compactView: false,
  });
  const toggle = (key: keyof typeof toggles) => setToggles((p) => ({ ...p, [key]: !p[key] }));

  const handleSaveProfile = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").update({
      first_name: firstName, last_name: lastName, username, display_name: displayName,
      bio, website, phone, country, timezone, updated_at: new Date().toISOString(),
    }).eq("id", user.id);
    if (error) toast.error(error.message);
    else { toast.success("Profile saved"); await refreshProfile(); }
    setSaving(false);
  };

  const handleUpdatePassword = async () => {
    if (newPassword !== confirmPassword) { toast.error("Passwords don't match"); return; }
    if (newPassword.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) toast.error(error.message);
    else { toast.success("Password updated"); setNewPassword(""); setConfirmPassword(""); }
  };

  const initials = `${(firstName || "")[0] || ""}${(lastName || "")[0] || ""}`.toUpperCase() || "U";
  const activeTabData = tabs.find((t) => t.id === activeTab)!;

  const InputField = ({ label, value, onChange, type = "text", placeholder, helper }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; helper?: string }) => (
    <div>
      <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all" />
      {helper && <p className="text-[10px] text-[#B0B0B0] mt-1">{helper}</p>}
    </div>
  );

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-6xl mx-auto">
      <motion.div variants={fadeUp} className="mb-8">
        <div className="flex items-center gap-2 text-xs text-[#B0B0B0] mb-3">
          <Settings size={12} /><span>Settings</span><ChevronRight size={10} /><span className="text-[#0A0A0A] font-medium">{activeTabData.label}</span>
        </div>
        <h1 className="text-2xl font-display font-semibold text-[#0A0A0A]">Settings</h1>
        <p className="text-sm text-[#8A8A8A] mt-1">Manage your account, security, and preferences.</p>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-60 shrink-0">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:sticky lg:top-6">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all whitespace-nowrap ${activeTab === tab.id ? "bg-[#0A0A0A] text-white shadow-md" : "text-[#6B6B6B] hover:bg-[#F7F7F7] hover:text-[#0A0A0A]"}`}>
                <tab.icon size={16} className="shrink-0" />
                <div className="hidden lg:block">
                  <p className="text-sm font-medium leading-tight">{tab.label}</p>
                  <p className={`text-[10px] leading-tight mt-0.5 ${activeTab === tab.id ? "text-white/60" : "text-[#B0B0B0]"}`}>{tab.desc}</p>
                </div>
                <span className="lg:hidden text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="space-y-5">
              {activeTab === "account" && (
                <>
                  <SectionCard title="Profile Information" description="Your personal details and identity">
                    <div className="flex flex-col sm:flex-row items-start gap-6 mb-6">
                      <div className="relative group">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0A0A0A] to-[#333] flex items-center justify-center text-white text-2xl font-semibold shadow-lg">{initials}</div>
                        <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border border-[#E8E8E8] rounded-lg flex items-center justify-center shadow-sm hover:shadow-md hover:scale-105 transition-all">
                          <Camera size={12} className="text-[#6B6B6B]" />
                        </button>
                      </div>
                      <div className="flex-1 space-y-4 w-full">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <InputField label="First Name" value={firstName} onChange={setFirstName} />
                          <InputField label="Last Name" value={lastName} onChange={setLastName} />
                        </div>
                        <InputField label="Username" value={username} onChange={setUsername} helper={`monefile.com/@${username}`} />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Email</label>
                        <input type="email" value={user?.email || ""} disabled className="w-full bg-[#F2F2F2] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#9B9B9B] cursor-not-allowed" />
                      </div>
                      <InputField label="Phone" value={phone} onChange={setPhone} type="tel" />
                      <InputField label="Country" value={country} onChange={setCountry} />
                      <InputField label="Timezone" value={timezone} onChange={setTimezone} />
                    </div>
                    <div className="flex justify-end mt-6 pt-4 border-t border-[#F5F5F5]">
                      <button onClick={handleSaveProfile} disabled={saving} className="bg-[#0A0A0A] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm disabled:opacity-50">
                        {saving ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </SectionCard>

                  <SectionCard title="Public Profile" description="Visible on your bio pages">
                    <div className="space-y-4">
                      <InputField label="Display Name" value={displayName} onChange={setDisplayName} />
                      <div>
                        <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Bio</label>
                        <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all resize-none h-20" />
                      </div>
                      <InputField label="Website" value={website} onChange={setWebsite} />
                    </div>
                  </SectionCard>

                  <SectionCard title="Danger Zone">
                    <p className="text-xs text-[#B0B0B0] mb-4">These actions are irreversible.</p>
                    <div className="flex flex-wrap gap-3">
                      <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E8E8E8] rounded-xl text-sm text-[#6B6B6B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-all"><Download size={14} /> Export Data</button>
                      <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-red-200 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all"><Trash2 size={14} /> Delete Account</button>
                    </div>
                  </SectionCard>
                </>
              )}

              {activeTab === "security" && (
                <>
                  <SectionCard title="Password" description="Update your password">
                    <div className="space-y-4 max-w-md">
                      <InputField label="New Password" value={newPassword} onChange={setNewPassword} type="password" placeholder="••••••••" />
                      <InputField label="Confirm New Password" value={confirmPassword} onChange={setConfirmPassword} type="password" placeholder="••••••••" />
                      <button onClick={handleUpdatePassword} className="bg-[#0A0A0A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors shadow-sm">Update Password</button>
                    </div>
                  </SectionCard>

                  <SectionCard title="Two-Factor Authentication" badge="Recommended">
                    <div className="space-y-3">
                      {[
                        { method: "Authenticator App", desc: "Google Authenticator or Authy", enabled: false, icon: Smartphone },
                        { method: "Email OTP", desc: "Verification codes via email", enabled: true, icon: Mail },
                      ].map((m) => (
                        <div key={m.method} className="flex items-center gap-4 p-4 rounded-xl border border-[#F0F0F0]">
                          <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] flex items-center justify-center"><m.icon size={18} className="text-[#6B6B6B]" /></div>
                          <div className="flex-1"><p className="text-sm font-medium text-[#0A0A0A]">{m.method}</p><p className="text-xs text-[#9B9B9B]">{m.desc}</p></div>
                          {m.enabled ? <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full"><CheckCircle2 size={12} /> Active</span>
                            : <button className="text-xs font-semibold text-[#0A0A0A] border border-[#E0E0E0] px-4 py-2 rounded-xl hover:bg-[#F7F7F7] transition-colors">Setup</button>}
                        </div>
                      ))}
                    </div>
                  </SectionCard>
                </>
              )}

              {activeTab === "monetization" && (
                <>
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
                  <SectionCard title="Ad Formats" description="Choose which ad formats to display">
                    <ToggleRow label="Banner Ads" desc="Standard display banners" enabled={toggles.bannerAds} onToggle={() => toggle("bannerAds")} />
                    <ToggleRow label="Native Ads" desc="Blends with content" enabled={toggles.nativeAds} onToggle={() => toggle("nativeAds")} />
                    <ToggleRow label="Interstitial" desc="Full-screen between actions" enabled={toggles.interstitial} onToggle={() => toggle("interstitial")} />
                  </SectionCard>
                </>
              )}

              {activeTab === "notifications" && (
                <>
                  <SectionCard title="Email Notifications">
                    <ToggleRow label="New Downloads" desc="When someone downloads your file" enabled={toggles.emailDownload} onToggle={() => toggle("emailDownload")} />
                    <ToggleRow label="Earnings Updates" desc="Daily earnings summary" enabled={toggles.emailEarnings} onToggle={() => toggle("emailEarnings")} />
                    <ToggleRow label="Security Alerts" desc="New logins and suspicious activity" enabled={toggles.emailSecurity} onToggle={() => toggle("emailSecurity")} />
                  </SectionCard>
                </>
              )}

              {activeTab === "payments" && (
                <SectionCard title="Payment Methods" description="Manage how you receive payouts">
                  <p className="text-sm text-[#9B9B9B]">No payment methods configured yet. Add one to start receiving payouts.</p>
                  <button className="mt-4 text-sm font-semibold text-[#0A0A0A] border border-dashed border-[#D0D0D0] px-4 py-2.5 rounded-xl hover:bg-[#F7F7F7] transition-all w-full">+ Add Payment Method</button>
                </SectionCard>
              )}

              {activeTab === "billing" && (
                <SectionCard title="Current Plan" description="You are on the Free plan">
                  <p className="text-sm text-[#9B9B9B]">Upgrade to Pro for more features and higher limits.</p>
                  <button className="mt-4 bg-[#0A0A0A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors">Upgrade to Pro</button>
                </SectionCard>
              )}

              {activeTab === "preferences" && (
                <>
                  <SectionCard title="Appearance">
                    <ToggleRow label="Dark Mode" desc="Switch to dark color scheme" enabled={toggles.darkMode} onToggle={() => toggle("darkMode")} />
                    <ToggleRow label="Compact View" desc="Reduce spacing" enabled={toggles.compactView} onToggle={() => toggle("compactView")} />
                  </SectionCard>
                  <SectionCard title="Behavior">
                    <ToggleRow label="Auto-copy links" desc="Copy links on creation" enabled={toggles.autoCopy} onToggle={() => toggle("autoCopy")} />
                    <ToggleRow label="Confirm deletions" desc="Show confirmation before deleting" enabled={toggles.confirmDelete} onToggle={() => toggle("confirmDelete")} />
                  </SectionCard>
                </>
              )}

              {activeTab === "api" && (
                <SectionCard title="API Keys" badge="Business" description="Manage your API access tokens">
                  <p className="text-sm text-[#9B9B9B]">API access is available on the Business plan.</p>
                  <button className="mt-4 text-sm font-semibold text-[#0A0A0A] border border-dashed border-[#D0D0D0] px-4 py-2.5 rounded-xl hover:bg-[#F7F7F7] transition-all w-full">+ Generate New Key</button>
                </SectionCard>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SettingsPage;
