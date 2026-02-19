import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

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
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[95vw] glass border border-border rounded-full px-6 py-3 flex items-center justify-center gap-6 transition-shadow duration-300 ${
        scrolled ? "shadow-2xl shadow-black/40" : ""
      }`}
    >
      <a href="#" className="font-display text-lg tracking-tight text-foreground font-semibold whitespace-nowrap">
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

      <div className="hidden md:flex items-center gap-2 ml-2">
        <button className="px-3 py-1.5 text-sm font-body font-light text-muted-foreground hover:text-foreground transition-colors">
          Login
        </button>
        <button className="gradient-btn-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-body font-medium hover:opacity-90 transition-opacity">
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
              <button className="px-3 py-2 text-sm text-muted-foreground">Login</button>
              <button className="gradient-btn-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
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
