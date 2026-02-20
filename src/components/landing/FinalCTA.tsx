import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const FinalCTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const navigate = useNavigate();

  return (
    <section className="section-light py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-surface-grey opacity-50 pointer-events-none" />

      <div ref={ref} className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-4xl md:text-5xl gradient-text-dark font-medium mb-5 leading-tight">
            Share smarter with Monefile.
          </h2>
          <p className="font-body font-light text-muted-foreground max-w-md mx-auto mb-8 text-base">
            Create links, upload files, build your page, and track everything — all from one dashboard.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <button onClick={() => navigate("/auth")} className="bg-foreground text-background px-7 py-3 rounded-full font-body font-medium text-sm hover:opacity-90 transition-opacity">
              Get Started Free
            </button>
            <button onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })} className="border border-border text-foreground px-7 py-3 rounded-full font-body font-light text-sm hover:bg-surface-grey transition-colors">
              View Pricing
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
