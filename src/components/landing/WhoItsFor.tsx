import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, BookOpen, Briefcase, Megaphone, Globe } from "lucide-react";

const audiences = [
  { icon: <Users className="w-5 h-5" />, label: "Creators & influencers" },
  { icon: <BookOpen className="w-5 h-5" />, label: "Educators & course sellers" },
  { icon: <Briefcase className="w-5 h-5" />, label: "Freelancers & agencies" },
  { icon: <Megaphone className="w-5 h-5" />, label: "Marketers & growth teams" },
  { icon: <Globe className="w-5 h-5" />, label: "Anyone who shares online" },
];

const WhoItsFor = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-light py-20 md:py-28">
      <div ref={ref} className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl gradient-text-dark font-medium mb-4">
            Built for how people share today.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {audiences.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card-lift flex items-center gap-3 bg-surface-grey border border-border/20 rounded-xl px-5 py-4"
            >
              <span className="text-muted-foreground">{a.icon}</span>
              <span className="font-body font-light text-sm text-foreground/80">{a.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoItsFor;
