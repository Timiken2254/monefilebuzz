import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const TrustStrip = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  const stats = [
    { value: "50K+", label: "Links Created" },
    { value: "12K+", label: "Creators" },
    { value: "2M+", label: "Files Shared" },
    { value: "99.9%", label: "Uptime" },
  ];

  return (
    <section ref={ref} className="section-grey py-16 border-y border-border/30">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm font-body font-light text-muted-foreground mb-10 tracking-wide">
          Used by creators, educators, marketers, and teams to manage links and files in one place.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-mono text-3xl font-bold gradient-text-dark mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-body text-muted-foreground uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
