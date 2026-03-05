import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Link2, FileUp, Globe, QrCode, ArrowRight, ArrowLeft, Check, Sparkles, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const useCaseOptions = [
  { id: "links", label: "Shorten Links", description: "Create trackable short URLs", icon: Link2, color: "bg-blue-50", iconColor: "text-blue-600" },
  { id: "qr", label: "QR Codes", description: "Generate branded QR codes", icon: QrCode, color: "bg-amber-50", iconColor: "text-amber-600" },
  { id: "files", label: "File Sharing", description: "Upload & share files with analytics", icon: FileUp, color: "bg-emerald-50", iconColor: "text-emerald-600" },
  { id: "pages", label: "Bio Pages", description: "Build your link-in-bio page", icon: Globe, color: "bg-violet-50", iconColor: "text-violet-600" },
];

const fadeVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

const Onboarding = () => {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  // Step 1: Use cases
  const [selectedUseCases, setSelectedUseCases] = useState<string[]>([]);

  // Step 2: Profile
  const [displayName, setDisplayName] = useState(profile?.display_name || `${profile?.first_name || ""} ${profile?.last_name || ""}`.trim() || "");
  const [username, setUsername] = useState(profile?.username || "");

  const toggleUseCase = (id: string) => {
    setSelectedUseCases((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleFinish = async () => {
    if (!user) return;
    if (!username.trim()) { toast.error("Choose a username"); return; }

    setSaving(true);

    // Check username availability
    const { data: existing } = await supabase
      .from("profiles")
      .select("id")
      .eq("username", username.trim().toLowerCase())
      .neq("id", user.id)
      .maybeSingle();

    if (existing) {
      toast.error("Username already taken");
      setSaving(false);
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: displayName.trim() || null,
        username: username.trim().toLowerCase(),
        use_cases: selectedUseCases,
        onboarding_completed: true,
      })
      .eq("id", user.id);

    if (error) {
      toast.error(error.message);
      setSaving(false);
      return;
    }

    await refreshProfile();
    toast.success("Welcome to Monefile! 🎉");
    navigate("/dashboard", { replace: true });
    setSaving(false);
  };

  const steps = [
    {
      title: "What do you want to do?",
      subtitle: "Select all that apply — we'll customize your dashboard.",
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {useCaseOptions.map((opt) => {
            const selected = selectedUseCases.includes(opt.id);
            return (
              <button
                key={opt.id}
                onClick={() => toggleUseCase(opt.id)}
                className={`group text-left rounded-2xl border p-5 transition-all duration-200 ${
                  selected
                    ? "border-[#0A0A0A] bg-[#FAFAFA] shadow-md shadow-black/[0.04]"
                    : "border-[#E8E8E8] hover:border-[#C0C0C0] bg-white"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl ${opt.color} flex items-center justify-center`}>
                    <opt.icon size={18} className={opt.iconColor} />
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    selected ? "border-[#0A0A0A] bg-[#0A0A0A]" : "border-[#D0D0D0]"
                  }`}>
                    {selected && <Check size={12} className="text-white" />}
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-[#0A0A0A] mb-0.5">{opt.label}</h3>
                <p className="text-xs text-[#8A8A8A]">{opt.description}</p>
              </button>
            );
          })}
        </div>
      ),
    },
    {
      title: "Set up your profile",
      subtitle: "Choose your public identity on Monefile.",
      content: (
        <div className="space-y-5">
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block">Display Name</label>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="John Doe"
              className="w-full bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-[#0A0A0A] transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#6B6B6B] mb-1.5 block flex items-center gap-1.5">
              <User size={12} /> Username *
            </label>
            <div className="flex items-center bg-[#FAFAFA] border border-[#E8E8E8] rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#0A0A0A]/10 focus-within:border-[#0A0A0A] transition-all">
              <span className="text-xs text-[#9B9B9B] pl-4 pr-1 font-body">monefile.buzz/</span>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ""))}
                placeholder="your-username"
                className="flex-1 bg-transparent py-3 pr-4 text-sm text-[#0A0A0A] placeholder:text-[#C0C0C0] focus:outline-none"
              />
            </div>
            <p className="text-xs text-[#B0B0B0] mt-1.5">This becomes your public bio page URL</p>
          </div>
        </div>
      ),
    },
  ];

  const canProceed = step === 0 ? selectedUseCases.length > 0 : username.trim().length > 0;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8] px-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <a href="/" className="font-display text-2xl font-semibold text-[#0A0A0A] tracking-tight">Monefile</a>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          {steps.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i <= step ? "w-12 bg-[#0A0A0A]" : "w-6 bg-[#E0E0E0]"}`} />
          ))}
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-[#E8E8E8] shadow-sm p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={fadeVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h1 className="text-xl font-display font-semibold text-[#0A0A0A] mb-1">{steps[step].title}</h1>
                <p className="text-sm text-[#8A8A8A] font-body">{steps[step].subtitle}</p>
              </div>
              {steps[step].content}
            </motion.div>
          </AnimatePresence>

          {/* Nav */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#F2F2F2]">
            {step > 0 ? (
              <button onClick={() => setStep(step - 1)} className="flex items-center gap-1.5 text-sm text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">
                <ArrowLeft size={14} /> Back
              </button>
            ) : (
              <div />
            )}
            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed}
                className="flex items-center gap-2 bg-[#0A0A0A] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors disabled:opacity-40"
              >
                Continue <ArrowRight size={14} />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={!canProceed || saving}
                className="flex items-center gap-2 bg-[#0A0A0A] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#2A2A2A] transition-colors disabled:opacity-40"
              >
                {saving ? "Setting up..." : "Launch Dashboard"} <Sparkles size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Skip */}
        <button
          onClick={async () => {
            if (!user) return;
            await supabase.from("profiles").update({ onboarding_completed: true }).eq("id", user.id);
            await refreshProfile();
            navigate("/dashboard", { replace: true });
          }}
          className="block mx-auto mt-4 text-xs text-[#B0B0B0] hover:text-[#6B6B6B] transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
