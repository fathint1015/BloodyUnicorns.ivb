import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Tier {
  id: string;
  name: string;
  tagline: string;
  desc: string;
  rank: number;
  isTitle: boolean;
}

const TIERS: Tier[] = [
  {
    id: "title",
    name: "Title Partner",
    tagline: "MAXIMUM VISIBILITY",
    desc: "Primary branding across all touchpoints — jersey, content, events, and digital presence.",
    rank: 1,
    isTitle: true,
  },
  {
    id: "co",
    name: "Co-Partner",
    tagline: "STRONG VISIBILITY",
    desc: "Prominent branding across all content channels and matchday experiences.",
    rank: 2,
    isTitle: false,
  },
  {
    id: "associate",
    name: "Associate Partner",
    tagline: "SUPPORT BRANDING",
    desc: "Consistent exposure through selected touchpoints and team content.",
    rank: 3,
    isTitle: false,
  },
  {
    id: "digital",
    name: "Digital Partner",
    tagline: "SOCIAL AMPLIFICATION",
    desc: "Social media integration with digital content and online campaign reach.",
    rank: 4,
    isTitle: false,
  },
];

function TierCard({ tier, delay }: { tier: Tier; delay: number }) {
  const cardRef = useScrollReveal<HTMLDivElement>({
    direction: "scale",
    delay,
  });

  return (
    <div
      ref={cardRef}
      className="group relative rounded-sm transition-smooth overflow-hidden cursor-default"
      style={{
        border: tier.isTitle
          ? "1px solid oklch(0.54 0.27 29)"
          : "1px solid oklch(0.2 0 0)",
        background: tier.isTitle
          ? "linear-gradient(160deg, oklch(0.18 0.08 29 / 0.7) 0%, oklch(0.10 0.02 0) 100%)"
          : "oklch(0.12 0 0)",
        boxShadow: tier.isTitle
          ? "0 0 8px 1px oklch(0.54 0.27 29 / 0.3)"
          : "none",
      }}
      onMouseEnter={(e) => {
        if (!tier.isTitle) {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "oklch(0.54 0.27 29)";
          el.style.boxShadow = "0 0 8px 1px oklch(0.54 0.27 29 / 0.3)";
        }
      }}
      onMouseLeave={(e) => {
        if (!tier.isTitle) {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "oklch(0.2 0 0)";
          el.style.boxShadow = "none";
        }
      }}
      data-ocid={`tier-${tier.id}`}
    >
      {/* Top border accent — always visible on title, hover for others */}
      <div
        className={`absolute top-0 left-0 right-0 h-0.5 transition-smooth ${
          tier.isTitle ? "bg-primary" : "bg-transparent group-hover:bg-primary"
        }`}
        style={
          tier.isTitle ? { boxShadow: "0 0 8px 1px rgba(255,26,26,0.4)" } : {}
        }
      />

      <div className="p-7">
        {/* Rank badge + tagline row */}
        <div className="flex items-center justify-between mb-6">
          <span
            className="font-mono text-xs tracking-[0.4em] font-bold px-2.5 py-1 rounded-sm"
            style={{
              color: "#ff1a1a",
              background: "rgba(255,26,26,0.12)",
              border: "1px solid rgba(255,26,26,0.3)",
            }}
          >
            {String(tier.rank).padStart(2, "0")}
          </span>
          <span
            className={`font-mono text-[10px] tracking-[0.3em] px-2.5 py-1 rounded-sm ${
              tier.isTitle
                ? "bg-primary text-primary-foreground"
                : "border border-border text-muted-foreground group-hover:border-primary group-hover:text-primary transition-smooth"
            }`}
          >
            {tier.tagline}
          </span>
        </div>

        {/* Tier name */}
        <h3
          className={`font-display text-2xl md:text-3xl font-black uppercase tracking-tighter mb-3 transition-smooth heading-section ${
            tier.isTitle
              ? "text-foreground text-glow-red"
              : "text-foreground group-hover:text-primary"
          }`}
        >
          {tier.name}
        </h3>

        {/* Description */}
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          {tier.desc}
        </p>

        {/* Bottom CTA hint */}
        <div
          className={`mt-6 pt-4 border-t border-border flex items-center justify-between transition-smooth ${
            tier.isTitle ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <span className="font-mono text-xs tracking-widest text-primary">
            INQUIRE
          </span>
          <span className="text-primary font-mono text-sm">→</span>
        </div>
      </div>
    </div>
  );
}

export function SponsorshipSection() {
  const headingRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const ctaRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 500,
  });

  const scrollTo = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="sponsorship"
      className="relative section-padding px-6 bg-card overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, oklch(0.27 0.27 26 / 0.1) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-14" />

        {/* Heading */}
        <div ref={headingRef} className="mb-4">
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-primary mb-4">
            Investment
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-foreground leading-none heading-section">
            SPONSORSHIP
            <br />
            <span className="text-primary text-glow-red">INVESTMENT</span>
          </h2>
        </div>
        <p className="font-body text-muted-foreground mb-14 max-w-sm">
          Choose your level of dominance. Every tier is built to deliver.
        </p>

        {/* Tier cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
          {TIERS.map((tier, i) => (
            <TierCard key={tier.id} tier={tier} delay={i * 100} />
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="text-center">
          <div className="section-divider mb-10" />
          <p className="font-display text-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
            Ready to dominate together?
          </p>
          <button
            type="button"
            onClick={scrollTo}
            className="group inline-flex items-center gap-3 px-12 py-4 border border-primary text-foreground font-display font-black text-sm tracking-[0.25em] uppercase transition-smooth hover:bg-primary hover:text-primary-foreground rounded-sm"
            style={{ willChange: "transform" }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.boxShadow =
                "0 0 30px 6px oklch(0.54 0.27 29 / 0.4), 0 0 60px 12px oklch(0.54 0.27 29 / 0.15)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.boxShadow = "none";
            }}
            data-ocid="sponsorship-inquire-cta"
          >
            Inquire About Partnership
            <span className="inline-block transition-smooth group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
