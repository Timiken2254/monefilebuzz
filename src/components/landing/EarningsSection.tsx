import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { DollarSign, FileText, Globe } from "lucide-react";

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
            Earn from your content — if you want to.
          </h2>

          <p className="font-body font-light text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
            Enable ads on your <strong className="text-foreground/80">file download pages</strong> and <strong className="text-foreground/80">bio pages</strong> to earn based on engagement. 
            Links and QR codes drive traffic to your monetized content. You're always in control.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 max-w-md mx-auto mb-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-secondary border border-border rounded-xl px-4 py-4 text-left"
            >
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-foreground/60" />
                <span className="text-xs font-body font-medium text-foreground/80">File Downloads</span>
              </div>
              <p className="font-body font-light text-xs text-muted-foreground">Earn per 1,000 downloads based on visitor location and quality.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="bg-secondary border border-border rounded-xl px-4 py-4 text-left"
            >
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-foreground/60" />
                <span className="text-xs font-body font-medium text-foreground/80">Page Views</span>
              </div>
              <p className="font-body font-light text-xs text-muted-foreground">Earn per 1,000 views on your bio pages with ads enabled.</p>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 max-w-md mx-auto">
            {["Monetization is optional", "Clean experience on Pro", "Based on engagement quality"].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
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
