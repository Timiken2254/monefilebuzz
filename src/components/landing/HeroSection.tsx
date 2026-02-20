import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import heroDashboard from "@/assets/hero-dashboard.png";

const cycleWords = ["Links.", "Files.", "Creator Pages.", "Short URLs."];

const HeroSection = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % cycleWords.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-dark relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] gradient-glow opacity-40 pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left: Copy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-6">
            <span className="gradient-text">Your {" "}</span>
            <span className="inline-block min-w-[200px]">
              <motion.span
                key={wordIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="gradient-text italic"
              >
                {cycleWords[wordIndex]}
              </motion.span>
            </span>
            <br />
            <span className="gradient-text">All in One Place.</span>
          </h1>

          <p className="text-muted-foreground font-body font-light text-lg leading-relaxed mb-8 max-w-md">
            Monefile lets you create shareable links, upload files, and build customizable link-in-bio pages — plus optional engagement-based earnings.
          </p>

          <div className="flex flex-wrap gap-4">
            <button onClick={() => navigate("/auth")} className="gradient-btn-primary text-primary-foreground px-7 py-3 rounded-full font-body font-medium text-sm hover:opacity-90 transition-opacity">
              Get Started Free
            </button>
            <button onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })} className="border border-border text-foreground px-7 py-3 rounded-full font-body font-light text-sm hover:bg-secondary/30 transition-colors">
              See How It Works
            </button>
          </div>
        </motion.div>

        {/* Right: Dashboard */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 gradient-glow opacity-30 scale-110 rounded-3xl" />
          <img
            src={heroDashboard}
            alt="Monefile dashboard showing analytics, link management, and file uploads"
            className="relative rounded-2xl border border-border shadow-2xl shadow-black/50 w-full"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
