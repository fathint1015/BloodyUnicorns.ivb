import { motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Squad", href: "#squad" },
  { label: "Sponsorship", href: "#sponsorship" },
  { label: "Products", href: "#products" },
  { label: "Highlights", href: "#highlights" },
  { label: "Contact", href: "#contact" },
];

export function StickyNav() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) =>
      document.getElementById(l.href.slice(1)),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { threshold: 0.3 },
    );

    for (const s of sections) {
      if (s) observer.observe(s);
    }
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const el = document.getElementById(href.slice(1));
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-[9980]"
      style={{
        background: scrolled ? "rgba(10,10,10,0.92)" : "rgba(10,10,10,0.75)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled
          ? "1px solid rgba(255,26,26,0.18)"
          : "1px solid rgba(255,26,26,0.08)",
        boxShadow: scrolled
          ? "0 4px 32px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,26,26,0.06)"
          : "none",
        transition:
          "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      data-ocid="sticky-nav"
    >
      {/* Thin red top accent */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,26,26,0.5) 50%, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
        {/* Logo + Team Name */}
        <button
          type="button"
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-3 group"
          aria-label="Bloody Unicorns home"
        >
          <img
            src="/assets/images/logo.jpeg"
            alt="BU"
            className="w-7 h-7 rounded-full object-cover transition-all duration-300 group-hover:shadow-[0_0_8px_2px_rgba(255,26,26,0.5)]"
          />
          <span className="font-display font-black text-sm uppercase tracking-widest text-foreground group-hover:text-primary transition-colors duration-200 hidden sm:block">
            Bloody Unicorns
          </span>
        </button>

        {/* Nav links */}
        <nav className="flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollTo(link.href)}
              className={`px-3 py-1.5 text-xs font-mono tracking-widest uppercase transition-all duration-200 rounded-sm ${
                active === link.href
                  ? "text-primary border-b border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </button>
          ))}

          <a
            href="https://www.instagram.com/bloodyunicorns_ivb?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-3 py-1.5 text-xs font-mono tracking-widest uppercase border border-primary/40 text-primary rounded-sm transition-all duration-200 hover:border-primary hover:shadow-[0_0_10px_2px_rgba(255,26,26,0.3)]"
            data-ocid="nav-instagram"
          >
            Instagram
          </a>

          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="ml-1 px-3 py-1.5 text-xs font-mono tracking-widest uppercase bg-primary text-primary-foreground rounded-sm transition-all duration-200 hover:shadow-[0_0_14px_3px_rgba(255,26,26,0.45)] hover:scale-105"
            style={{ color: "#0a0a0a" }}
            data-ocid="nav-partner-cta"
          >
            Partner
          </button>
        </nav>
      </div>
    </motion.header>
  );
}
