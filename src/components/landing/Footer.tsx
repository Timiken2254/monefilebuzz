const footerLinks = {
  Product: ["Link Shortener", "File Hosting", "Bio Pages", "Analytics"],
  Features: ["Custom Domains", "Monetization", "API Access", "Themes"],
  Resources: ["Blog", "Documentation", "Help Center", "Community"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const Footer = () => (
  <footer className="section-dark border-t border-border py-14">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="font-display text-lg font-semibold text-foreground mb-3">Monefile</div>
          <p className="font-body font-light text-xs text-muted-foreground leading-relaxed">
            Links, files, and pages made simple.
          </p>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-body text-xs uppercase tracking-widest text-muted-foreground mb-4">{title}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="font-body font-light text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body font-light text-xs text-muted-foreground">
          © {new Date().getFullYear()} Monefile. All rights reserved.
        </p>
        <div className="flex gap-4">
          {["Twitter", "GitHub", "Discord"].map((s) => (
            <a key={s} href="#" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
              {s}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
