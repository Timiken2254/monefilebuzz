import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const navItems = [
  { label: "Features", target: "features" },
  { label: "Files", target: "files" },
  { label: "Links", target: "links" },
  { label: "Analytics", target: "analytics" },
  { label: "Pricing", target: "pricing" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ position: "fixed", top: 16, left: "50%", x: "-50%", zIndex: 50 }}
      className={`w-auto max-w-[95vw] glass border border-border rounded-full px-4 py-2.5 flex items-center gap-1 transition-shadow duration-300 ${
        scrolled ? "shadow-2xl shadow-black/40" : ""
      }`}
    >
      <a href="#" className="font-display text-lg tracking-tight text-foreground font-semibold whitespace-nowrap mr-4">
        Monefile
      </a>

      {/* Desktop */}
      <div className="hidden md:flex items-center gap-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => scrollTo(item.target)}
            className="px-3 py-1.5 text-sm font-body font-light text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-full hover:bg-secondary/50"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-2 ml-3">
        <button onClick={() => navigate("/auth")} className="px-3 py-1.5 text-sm font-body font-light text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap">
          Login
        </button>
        <button onClick={() => navigate("/auth")} className="gradient-btn-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-body font-medium hover:opacity-90 transition-opacity whitespace-nowrap">
          Get Started
        </button>
      </div>

      {/* Mobile toggle */}
      <button className="md:hidden text-foreground ml-auto" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 left-0 right-0 glass border border-border rounded-2xl p-4 flex flex-col gap-2 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.target)}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground text-left rounded-lg hover:bg-secondary/50 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="border-t border-border pt-2 mt-2 flex flex-col gap-2">
              <button onClick={() => { navigate("/auth"); setMobileOpen(false); }} className="px-3 py-2 text-sm text-muted-foreground">Login</button>
              <button onClick={() => { navigate("/auth"); setMobileOpen(false); }} className="gradient-btn-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
