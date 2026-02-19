import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { DollarSign } from "lucide-react";

const EarningsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-dark py-20 md:py-28">
      <div ref={ref} className="container mx-auto px-6 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs font-body uppercase tracking-widest text-muted-foreground mb-6">
            <DollarSign className="w-4 h-4" />
            Optional
          </div>

          <h2 className="font-display text-3xl md:text-4xl gradient-text font-medium mb-5">
            Earn from engagement — if you want to.
          </h2>

          <p className="font-body font-light text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
            Monefile offers optional monetization for shared links and file downloads. When enabled, engagement can generate earnings through ads or creator pools. You're always in control.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 max-w-md mx-auto">
            {["Monetization is optional", "Clean experience on Pro", "Based on engagement quality"].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="bg-secondary border border-border rounded-xl px-4 py-3"
              >
                <p className="font-body font-light text-xs text-muted-foreground">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EarningsSection;
