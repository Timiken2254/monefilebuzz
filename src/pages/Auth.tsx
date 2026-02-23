import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Link, Upload, BarChart3, User, ArrowRight, TrendingUp, Users, FileText } from "lucide-react";

/* ─── Showcase slides ─── */
const slides = [
  {
    id: 1,
    title: "Smart Short Links",
    description: "Create trackable, shareable links in seconds. Monitor clicks, devices, and traffic quality in real time.",
    icon: <Link className="w-6 h-6" />,
    stats: [
      { label: "Links Created", value: "2.4M+", icon: <Link className="w-4 h-4" /> },
      { label: "Total Clicks", value: "18.7M", icon: <TrendingUp className="w-4 h-4" /> },
    ],
    chart: [35, 52, 41, 68, 55, 78, 62, 85, 73, 92, 88, 95],
  },
  {
    id: 2,
    title: "File Uploads & Sharing",
    description: "Upload documents, images, and media. Get secure download links with built-in analytics.",
    icon: <Upload className="w-6 h-6" />,
    stats: [
      { label: "Files Hosted", value: "850K+", icon: <FileText className="w-4 h-4" /> },
      { label: "Downloads", value: "5.2M", icon: <TrendingUp className="w-4 h-4" /> },
    ],
    chart: [20, 38, 45, 32, 58, 42, 70, 65, 80, 75, 90, 85],
  },
  {
    id: 3,
    title: "Creator Pages",
    description: "Build a customizable link-in-bio page. Showcase your content, socials, and brand in one place.",
    icon: <User className="w-6 h-6" />,
    stats: [
      { label: "Creators", value: "120K+", icon: <Users className="w-4 h-4" /> },
      { label: "Page Views", value: "9.1M", icon: <TrendingUp className="w-4 h-4" /> },
    ],
    chart: [15, 28, 35, 50, 42, 65, 58, 72, 80, 68, 88, 96],
  },
  {
    id: 4,
    title: "Analytics & Insights",
    description: "Track views, clicks, downloads, and engagement. Make data-driven decisions effortlessly.",
    icon: <BarChart3 className="w-6 h-6" />,
    stats: [
      { label: "Data Points", value: "45M+", icon: <BarChart3 className="w-4 h-4" /> },
      { label: "Avg. CTR", value: "12.4%", icon: <TrendingUp className="w-4 h-4" /> },
    ],
    chart: [40, 55, 48, 72, 60, 82, 75, 90, 68, 95, 88, 100],
  },
];

/* ─── Mini chart component ─── */
const MiniChart = ({ data }: { data: number[] }) => {
  const max = Math.max(...data);
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * 280},${100 - (v / max) * 80}`)
    .join(" ");
  const areaPoints = `0,100 ${points} 280,100`;

  return (
    <svg viewBox="0 0 280 100" className="w-full h-20" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(0 0% 50%)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="hsl(0 0% 50%)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#chartGrad)" />
      <polyline points={points} fill="none" stroke="hsl(0 0% 60%)" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
};

/* ─── Auth Page ─── */
const Auth = () => {
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen flex bg-background">
      {/* ─── LEFT: Auth Form ─── */}
      <div className="w-full lg:w-[560px] xl:w-[620px] flex flex-col justify-center px-6 sm:px-10 md:px-16 py-12 relative z-10">
        {/* Logo */}
        <a href="/" className="font-display text-2xl text-foreground font-semibold mb-12">
          Monefile
        </a>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            {/* Heading */}
            <h1 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-2">
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h1>
            <p className="text-muted-foreground font-body font-light text-sm mb-8">
              {mode === "signup"
                ? "Start sharing links, files, and pages in minutes."
                : "Sign in to your Monefile dashboard."}
            </p>

            {/* Google button */}
            <button className="w-full flex items-center justify-center gap-3 border border-border rounded-lg px-4 py-3 text-sm font-body font-medium text-foreground hover:bg-secondary transition-colors mb-6">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground font-body">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {/* Email */}
              <div>
                <label className="text-xs font-body font-medium text-muted-foreground mb-1.5 block">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                />
              </div>

              {/* Name row (signup only) */}
              {mode === "signup" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="grid grid-cols-2 gap-3"
                >
                  <div>
                    <label className="text-xs font-body font-medium text-muted-foreground mb-1.5 block">First name</label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-body font-medium text-muted-foreground mb-1.5 block">Last name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                    />
                  </div>
                </motion.div>
              )}

              {/* Password row */}
              <div className={mode === "signup" ? "grid grid-cols-2 gap-3" : ""}>
                <div>
                  <label className="text-xs font-body font-medium text-muted-foreground mb-1.5 block">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full bg-secondary border border-border rounded-lg px-4 py-3 pr-10 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {mode === "signup" && (
                  <div>
                    <label className="text-xs font-body font-medium text-muted-foreground mb-1.5 block">Confirm password</label>
                    <div className="relative">
                      <input
                        type={showConfirm ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full bg-secondary border border-border rounded-lg px-4 py-3 pr-10 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full gradient-btn-primary text-primary-foreground rounded-lg py-3 text-sm font-body font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mt-2"
              >
                {mode === "signup" ? "Create account" : "Sign in"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Toggle mode */}
            <p className="text-center text-sm text-muted-foreground font-body mt-6">
              {mode === "signup" ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                onClick={() => setMode(mode === "signup" ? "login" : "signup")}
                className="text-foreground font-medium hover:underline underline-offset-4 transition-all"
              >
                {mode === "signup" ? "Sign in" : "Sign up"}
              </button>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ─── RIGHT: Feature Showcase ─── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden border-l border-border">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-secondary" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(0 0% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 50%) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full gradient-glow opacity-40" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full px-12 xl:px-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full max-w-lg"
            >
              {/* Feature badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-body uppercase tracking-widest text-muted-foreground mb-6">
                {slide.icon}
                Feature
              </div>

              {/* Title */}
              <h2 className="font-display text-3xl xl:text-4xl font-medium gradient-text leading-tight mb-4">
                {slide.title}
              </h2>
              <p className="text-muted-foreground font-body font-light text-sm leading-relaxed mb-8 max-w-md">
                {slide.description}
              </p>

              {/* Stat cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {slide.stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="border border-border rounded-xl p-4 bg-card/50 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      {stat.icon}
                      <span className="text-xs font-body">{stat.label}</span>
                    </div>
                    <span className="text-2xl font-mono font-semibold text-foreground">{stat.value}</span>
                  </motion.div>
                ))}
              </div>

              {/* Chart card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="border border-border rounded-xl p-5 bg-card/50 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-body text-muted-foreground">Engagement (12 months)</span>
                  <span className="text-xs font-mono text-foreground/60">+24.5%</span>
                </div>
                <MiniChart data={slide.chart} />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators */}
          <div className="flex items-center gap-2 mt-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentSlide ? "w-8 bg-foreground" : "w-1.5 bg-muted-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
