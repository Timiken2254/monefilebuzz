import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Link, Upload, User, BarChart3, Sparkles, QrCode, DollarSign } from "lucide-react";

interface FeatureData {
  id: string;
  icon: ReactNode;
  heading: string;
  body: string;
  bullets?: string[];
  reversed?: boolean;
  bgClass: string;
}

const features: FeatureData[] = [
  {
    id: "what-is",
    icon: <Sparkles className="w-5 h-5" />,
    heading: "More than a link. More than a file. One smart place to share.",
    body: "Monefile is a modern sharing platform that brings together link shortening, file hosting, and creator pages into a single dashboard. Whether you're sharing content, resources, downloads, or your online presence — Monefile gives you control, insight, and flexibility.",
    bgClass: "section-dark",
  },
  {
    id: "links",
    icon: <Link className="w-5 h-5" />,
    heading: "Turn any URL into a smart, trackable link.",
    body: "Paste any link and Monefile instantly creates a clean, shareable URL that redirects to your destination. Track views, clicks, and engagement in real time.",
    bullets: ["Social media links", "Marketing campaigns", "Affiliate URLs", "WhatsApp & SMS sharing"],
    reversed: true,
    bgClass: "section-light",
  },
  {
    id: "files",
    icon: <Upload className="w-5 h-5" />,
    heading: "Upload files. Share a link. That's it.",
    body: "Upload documents, images, videos, or resources and get a secure shareable link instantly. Your audience sees a clean download page with file details and a simple download experience.",
    bullets: ["PDFs and guides", "Media files", "Educational resources", "Client deliverables"],
    bgClass: "section-dark",
  },
  {
    id: "bio",
    icon: <User className="w-5 h-5" />,
    heading: "Build a personal link page that actually does more.",
    body: "Create a customizable link-in-bio page to showcase your content, socials, and links in one place. Add a profile photo, bio, social media accounts, and unlimited links — all fully customizable.",
    bullets: ["A creator homepage", "A business link hub", "A portfolio or resource page"],
    reversed: true,
    bgClass: "section-grey",
  },
  {
    id: "qr-codes",
    icon: <QrCode className="w-5 h-5" />,
    heading: "Generate QR codes that connect the physical to digital.",
    body: "Create dynamic QR codes for any link, file, or page. Print them on flyers, packaging, or merch — and track every scan with full analytics. Update the destination anytime without reprinting.",
    bullets: ["Product packaging", "Event flyers & posters", "Business cards", "Restaurant menus"],
    reversed: true,
    bgClass: "section-light",
  },
  {
    id: "analytics",
    icon: <BarChart3 className="w-5 h-5" />,
    heading: "See what people actually interact with.",
    body: "Every link, file, QR code, and page comes with built-in analytics. Track views, clicks, downloads, scans, and engagement quality so you know what works and what doesn't. No guesswork. Just clear insights.",
    bgClass: "section-dark",
  },
  {
    id: "earnings",
    icon: <DollarSign className="w-5 h-5" />,
    heading: "Earn from your content — completely optional.",
    body: "Enable ads on your file download pages and bio pages to earn based on real engagement. Links and QR codes drive traffic to your monetized content. You control what earns and what stays clean.",
    bullets: ["Earn per 1,000 file downloads", "Earn per 1,000 page views", "Geo-based CPM rates", "Pro plans = no ads, clean experience"],
    reversed: true,
    bgClass: "section-grey",
  },
];

const FeatureBlock = ({ feature }: { feature: FeatureData }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDark = feature.bgClass === "section-dark";

  return (
    <section id={feature.id} className={`${feature.bgClass} py-20 md:py-28`}>
      <div ref={ref} className="container mx-auto px-6">
        <div className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center ${feature.reversed ? "md:[direction:rtl]" : ""}`}>
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: feature.reversed ? 40 : -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="md:[direction:ltr]"
          >
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-6 text-xs font-body uppercase tracking-widest ${
              isDark ? "border-border text-muted-foreground" : "border-border/50 text-muted-foreground"
            }`}>
              {feature.icon}
              Feature
            </div>

            <h2 className={`font-display text-3xl md:text-4xl font-medium leading-tight mb-5 ${
              isDark ? "gradient-text" : "gradient-text-dark"
            }`}>
              {feature.heading}
            </h2>

            <p className={`font-body font-light text-base leading-relaxed mb-6 max-w-lg ${
              isDark ? "text-muted-foreground" : "text-muted-foreground"
            }`}>
              {feature.body}
            </p>

            {feature.bullets && (
              <ul className="space-y-2">
                {feature.bullets.map((b) => (
                  <li key={b} className={`font-body font-light text-sm flex items-center gap-2 ${
                    isDark ? "text-muted-foreground" : "text-muted-foreground"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isDark ? "bg-foreground/40" : "bg-primary-foreground/40 bg-foreground/40"}`} />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>

          {/* Visual placeholder - geometric shapes */}
          <motion.div
            initial={{ opacity: 0, x: feature.reversed ? -40 : 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="md:[direction:ltr] relative"
          >
            <div className={`aspect-[4/3] rounded-2xl border overflow-hidden relative ${
              isDark ? "border-border bg-secondary" : "border-border/40 bg-surface-grey"
            }`}>
              {/* 3D shapes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`w-28 h-28 rounded-2xl rotate-12 ${isDark ? "bg-muted/50" : "bg-border/30"} shimmer`} />
                <div className={`w-20 h-20 rounded-full -ml-6 mt-8 ${isDark ? "bg-muted/30" : "bg-border/20"}`} />
                <div className={`w-16 h-16 rounded-lg -ml-4 -mt-4 rotate-[-8deg] ${isDark ? "bg-muted/40" : "bg-border/25"}`} />
              </div>
              {/* Icon */}
              <div className="absolute bottom-4 right-4 opacity-20">
                <div className="scale-[3]">{feature.icon}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeatureSections = () => (
  <div id="features">
    {features.map((f) => (
      <FeatureBlock key={f.id} feature={f} />
    ))}
  </div>
);

export default FeatureSections;
