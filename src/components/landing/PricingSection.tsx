import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

interface Plan {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["Short links (limited)", "File uploads (limited)", "Basic analytics", "Bio page", "Monefile branding"],
    cta: "Start Free",
  },
  {
    name: "Starter",
    price: "$4.99",
    period: "/month",
    features: ["Higher link limits", "More themes", "Analytics dashboard", "Custom aliases", "Optional monetization"],
    cta: "Get Starter",
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/month",
    features: ["Clean pages, no ads", "Custom domain", "Advanced analytics", "Creator pool access", "Priority support"],
    highlighted: true,
    cta: "Go Pro",
  },
  {
    name: "Elite",
    price: "$14.99",
    period: "/month",
    features: ["Top limits", "Multi-domain support", "Priority delivery", "Advanced analytics", "Highest earnings multiplier"],
    cta: "Go Elite",
  },
];

const PricingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="section-dark py-20 md:py-28">
      <div ref={ref} className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl gradient-text font-medium mb-4">
            Start free. Upgrade when you need more.
          </h2>
          <p className="font-body font-light text-muted-foreground max-w-lg mx-auto">
            Flexible plans based on how much you share, customize, and analyze. Monetization is always optional.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
              className={`group rounded-2xl p-6 border relative overflow-hidden flex flex-col cursor-pointer transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/30 ${
                plan.highlighted
                  ? "border-foreground/20 bg-secondary"
                  : "border-border bg-card hover:border-foreground/10"
              }`}
            >
              {/* Glossy top edge */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-foreground/30 to-transparent transition-opacity duration-300 ${
                plan.highlighted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`} />

              <div className="mb-6">
                <div className="font-body text-xs uppercase tracking-widest text-muted-foreground mb-2">{plan.name}</div>
                <div className="flex items-baseline gap-1">
                  <span className="font-mono text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="font-body text-xs text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm font-body font-light text-muted-foreground">
                    <Check className="w-4 h-4 mt-0.5 text-silver shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-2.5 rounded-full text-sm font-body font-medium transition-all ${
                  plan.highlighted
                    ? "gradient-btn-primary text-primary-foreground hover:opacity-90"
                    : "border border-border text-foreground hover:bg-secondary/50"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
