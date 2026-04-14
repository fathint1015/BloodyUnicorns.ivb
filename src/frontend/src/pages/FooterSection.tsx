import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SiInstagram } from "react-icons/si";

const SOCIAL_LINKS = [
  {
    id: "mano",
    label: "@the.manovenkatesh",
    href: "https://www.instagram.com/the.manovenkatesh/",
    handle: "Team Owner",
  },
  {
    id: "bu",
    label: "@bloodyunicorns_ivb",
    href: "https://www.instagram.com/bloodyunicorns_ivb?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    handle: "Bloody Unicorns",
  },
  {
    id: "ivb",
    label: "@build.with.ivb",
    href: "https://www.instagram.com/build.with.ivb?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    handle: "IVB Platform",
  },
  {
    id: "invictus",
    label: "@invictus.ivb",
    href: "https://www.instagram.com/invictus.ivb/",
    handle: "Invictus League",
  },
];

const QUICK_LINKS = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "Squad", href: "#squad" },
  { label: "Sponsorship", href: "#sponsorship" },
  { label: "Products", href: "#products" },
  { label: "Highlights", href: "#highlights" },
  { label: "Contact", href: "#contact" },
];

const CONTACT_INFO = [
  { icon: "📍", text: "Chennai, India" },
  { icon: "🏆", text: "Invictus League by IVB" },
  { icon: "⚡", text: "Multi-Sport | Content-Driven" },
];

export function FooterSection() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  const brandRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const linksRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 100,
  });
  const socialRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 200,
  });

  const handleScroll = (href: string) => {
    document
      .getElementById(href.slice(1))
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="footer" className="relative bg-card overflow-hidden">
      {/* Thin red top border with glow */}
      <div
        className="h-px w-full bg-primary"
        style={{ boxShadow: "0 0 8px 1px rgba(255,26,26,0.4)" }}
      />

      {/* Ambient top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(139,0,0,0.06) 0%, transparent 100%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand column */}
          <div ref={brandRef} className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div
                className="relative w-11 h-11 rounded-full overflow-hidden"
                style={{ boxShadow: "0 0 8px 1px rgba(255,26,26,0.3)" }}
              >
                <img
                  src="/assets/images/logo.jpeg"
                  alt="Bloody Unicorns logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div>
                <span className="font-display font-black text-base uppercase tracking-widest text-foreground block">
                  Bloody Unicorns
                </span>
                <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-primary">
                  #FEAR THE MYTH
                </span>
              </div>
            </div>
            <p className="font-body text-xs text-muted-foreground leading-relaxed">
              A high-performance, content-driven sports team competing in
              Invictus by IVB, Chennai. Aggression. Discipline. Execution.
            </p>
            {/* Contact info */}
            <div className="flex flex-col gap-2 mt-1">
              {CONTACT_INFO.map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <span className="text-xs" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground tracking-wide">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div ref={linksRef}>
            <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-5">
              Navigate
            </p>
            <nav
              className="flex flex-col gap-2.5"
              aria-label="Footer navigation"
            >
              {QUICK_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleScroll(link.href)}
                  className="font-mono text-xs tracking-widest uppercase text-silver transition-smooth text-left w-fit"
                  style={{ transition: "color 0.2s ease" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "#ff1a1a";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "";
                  }}
                  data-ocid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div ref={socialRef}>
            <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-5">
              Follow Us
            </p>
            <div className="flex flex-col gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 transition-smooth"
                  aria-label={`Instagram: ${link.label}`}
                  data-ocid={`footer-social-${link.id}`}
                >
                  <div
                    className="w-8 h-8 border border-border rounded-sm flex items-center justify-center transition-smooth"
                    style={{
                      transition:
                        "border-color 0.2s ease, box-shadow 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "rgba(255,26,26,0.6)";
                      el.style.boxShadow = "0 0 8px 1px rgba(255,26,26,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "";
                      el.style.boxShadow = "none";
                    }}
                  >
                    <SiInstagram
                      className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-smooth"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-mono text-xs tracking-widest text-foreground group-hover:text-primary transition-smooth truncate">
                      {link.label}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                      {link.handle}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p
            className="text-muted-foreground tracking-wider"
            style={{ fontFamily: "var(--font-mono)", fontSize: "11px" }}
          >
            © {year} Bloody Unicorns. All rights reserved.
          </p>
          <p
            className="text-muted-foreground tracking-wider"
            style={{ fontFamily: "var(--font-mono)", fontSize: "11px" }}
          >
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              className="text-primary transition-smooth"
              style={{ transition: "color 0.2s ease" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--foreground)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "";
              }}
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
