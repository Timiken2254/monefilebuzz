import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const NewsletterSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-dark py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 gradient-glow opacity-20 pointer-events-none" />

      <div ref={ref} className="container mx-auto px-6 max-w-xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display text-2xl md:text-3xl gradient-text font-medium mb-3">
            Stay updated with Monefile
          </h2>
          <p className="font-body font-light text-muted-foreground text-sm mb-8">
            Get the latest features, tips, and updates for your links, files, and pages.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-secondary border border-border rounded-full px-5 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-silver/50"
            />
            <button className="gradient-btn-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-body font-medium hover:opacity-90 transition-opacity whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
