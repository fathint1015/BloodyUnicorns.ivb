import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Eye, Layers, Users, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const VALUE_PROPS: {
  number: string;
  icon: LucideIcon;
  headline: string;
  body: string;
}[] = [
  {
    number: "01",
    icon: Eye,
    headline: "High Visibility",
    body: "Across matches and content — your brand is always in frame.",
  },
  {
    number: "02",
    icon: Zap,
    headline: "50+ Matches",
    body: "Repeated exposure that compounds into strong, lasting recall.",
  },
  {
    number: "03",
    icon: Users,
    headline: "Young Audience",
    body: "Direct access to an engaged, action-driven, digital-native fanbase.",
  },
  {
    number: "04",
    icon: Layers,
    headline: "Brand Integration",
    body: "Woven into content — not just placed on it. You are part of the story.",
  },
];

function ValuePropCard({
  number,
  icon: Icon,
  headline,
  body,
  delay,
}: {
  number: string;
  icon: LucideIcon;
  headline: string;
  body: string;
  delay: number;
}) {
  const cardRef = useScrollReveal<HTMLDivElement>({ direction: "up", delay });

  return (
    <div
      ref={cardRef}
      className="group relative p-6 rounded-sm transition-smooth cursor-default overflow-hidden"
      style={{
        background: "oklch(0.12 0 0)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,26,26,0.55)";
        el.style.boxShadow = "0 0 8px 1px rgba(255,26,26,0.18)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,255,255,0.08)";
        el.style.boxShadow = "none";
      }}
      data-ocid={`why-partner-card-${number}`}
    >
      {/* Red top accent bar — visible on hover via CSS group */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 transition-smooth"
        style={{ background: "rgba(255,26,26,0)" }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.background = "#ff1a1a";
        }}
        ref={(el) => {
          if (!el) return;
          const parent = el.closest("[data-ocid]") as HTMLDivElement | null;
          if (parent) {
            parent.addEventListener("mouseenter", () => {
              el.style.background = "#ff1a1a";
            });
            parent.addEventListener("mouseleave", () => {
              el.style.background = "rgba(255,26,26,0)";
            });
          }
        }}
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-sm transition-smooth"
        style={{
          background: "rgba(255,26,26,0.08)",
          border: "1px solid rgba(255,26,26,0.2)",
        }}
      >
        <Icon size={22} style={{ color: "#ff1a1a" }} />
      </div>

      {/* Number + title */}
      <span className="font-mono text-xs tracking-[0.4em] text-primary mb-2 block opacity-50">
        {number}
      </span>
      <h3 className="font-display text-xl font-black uppercase tracking-tight text-foreground mb-3 heading-section">
        {headline}
      </h3>
      <p className="font-body text-sm text-muted-foreground leading-relaxed">
        {body}
      </p>
    </div>
  );
}

export function WhyPartnerSection() {
  const headingRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const closingRef = useScrollReveal<HTMLDivElement>({
    direction: "scale",
    delay: 500,
  });
  const ctaRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 700,
  });

  const scrollTo = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="why-partner"
      className="relative py-28 px-6 bg-card overflow-hidden"
    >
      {/* Subtle radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(139,0,0,0.1) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-14" />

        {/* Heading */}
        <div ref={headingRef} className="mb-16">
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-primary mb-4">
            Partnership
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-foreground leading-none heading-section">
            WHY PARTNER
            <br />
            <span className="text-primary text-glow-red">WITH US</span>
          </h2>
        </div>

        {/* 2×2 icon-card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {VALUE_PROPS.map((vp, i) => (
            <ValuePropCard
              key={vp.number}
              number={vp.number}
              icon={vp.icon}
              headline={vp.headline}
              body={vp.body}
              delay={i * 120}
            />
          ))}
        </div>

        {/* Closing statement — full-width bold silver */}
        <div ref={closingRef} className="relative mb-12">
          <div className="section-divider mb-12" />
          <div
            className="p-10 rounded-sm relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,0,0,0.1) 0%, rgba(10,10,10,0.8) 100%)",
              border: "1px solid rgba(255,26,26,0.25)",
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-0.5 bg-primary"
              style={{ boxShadow: "0 0 8px 1px rgba(255,26,26,0.3)" }}
            />
            <p className="font-display text-2xl md:text-4xl font-black text-center text-silver leading-snug heading-section">
              Your brand doesn't just appear.
              <br />
              <span className="text-primary text-glow-red">
                It becomes part of the experience.
              </span>
            </p>
          </div>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="text-center">
          <button
            type="button"
            onClick={scrollTo}
            className="group inline-flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground font-display font-black text-sm tracking-[0.25em] uppercase transition-smooth rounded-sm"
            style={{ color: "#0a0a0a" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 30px 6px rgba(255,26,26,0.4), 0 0 60px 12px rgba(255,26,26,0.15)";
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1)";
            }}
            data-ocid="why-partner-cta"
          >
            Partner With Us
            <span className="inline-block transition-smooth group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
