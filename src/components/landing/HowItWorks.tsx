import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Share2, TrendingUp } from "lucide-react";

const steps = [
  { icon: <Zap className="w-6 h-6" />, title: "Create your page", desc: "Set up your Monefile dashboard with links, files, and your bio page in minutes." },
  { icon: <Share2 className="w-6 h-6" />, title: "Share links or files", desc: "Generate short links, upload files, and share them anywhere with a single click." },
  { icon: <TrendingUp className="w-6 h-6" />, title: "Track & grow", desc: "Monitor performance with built-in analytics. Optionally enable earnings from engagement." },
];

const HowItWorks = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="section-grey py-20 md:py-28">
      <div ref={ref} className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl gradient-text-dark font-medium mb-4">
            How It Works
          </h2>
          <p className="font-body font-light text-muted-foreground max-w-md mx-auto">
            Three simple steps to start sharing smarter.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="card-lift bg-surface-light border border-border/30 rounded-2xl p-8 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-grey text-muted-foreground mb-5">
                {step.icon}
              </div>
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">
                Step {i + 1}
              </div>
              <h3 className="font-display text-xl gradient-text-dark font-medium mb-3">{step.title}</h3>
              <p className="font-body font-light text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
