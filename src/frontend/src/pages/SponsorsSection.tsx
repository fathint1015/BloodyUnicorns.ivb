import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { SponsorCard } from "@/types";

const PLACEHOLDER_SPONSORS: (SponsorCard & { label: string })[] = [
  { id: "1", name: "Partner 1", tier: "title", label: "SPONSOR" },
  { id: "2", name: "Partner 2", tier: "title", label: "SPONSOR" },
  { id: "3", name: "Partner 3", tier: "title", label: "SPONSOR" },
  { id: "4", name: "Partner 4", tier: "title", label: "SPONSOR" },
  { id: "5", name: "Partner 5", tier: "title", label: "SPONSOR" },
  { id: "6", name: "Partner 6", tier: "title", label: "SPONSOR" },
  { id: "7", name: "Partner 7", tier: "title", label: "SPONSOR" },
  { id: "8", name: "Partner 8", tier: "title", label: "SPONSOR" },
  { id: "9", name: "Partner 9", tier: "title", label: "SPONSOR" },
];

function SponsorCardItem({
  sponsor,
  index,
}: {
  sponsor: (typeof PLACEHOLDER_SPONSORS)[0];
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "scale",
    delay: index * 70,
  });

  return (
    <div
      ref={ref}
      className="group relative flex flex-col items-center justify-center gap-3 p-6 border border-border rounded-sm transition-smooth cursor-pointer"
      style={{
        background:
          "linear-gradient(135deg, rgba(20,8,8,0.5) 0%, rgba(10,10,10,0.9) 100%)",
        minHeight: "140px",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,26,26,0.6)";
        el.style.boxShadow = "0 0 8px 1px rgba(255,26,26,0.2)";
        el.style.transform = "scale(1.04)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "";
        el.style.boxShadow = "none";
        el.style.transform = "scale(1)";
      }}
      data-ocid={`sponsor-card-${sponsor.id}`}
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/0 group-hover:border-primary/80 transition-smooth" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/0 group-hover:border-primary/80 transition-smooth" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/0 group-hover:border-primary/80 transition-smooth" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/0 group-hover:border-primary/80 transition-smooth" />

      {/* SPONSOR label */}
      <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-primary">
        {sponsor.label}
      </span>

      {/* Placeholder logo area */}
      <div className="w-16 h-10 border border-border/50 rounded-sm flex items-center justify-center group-hover:border-primary/40 transition-smooth">
        <svg
          className="w-6 h-6 text-muted-foreground group-hover:text-primary/60 transition-smooth"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>

      {/* Partner name */}
      <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground group-hover:text-foreground transition-smooth">
        {sponsor.name}
      </span>
    </div>
  );
}

export function SponsorsSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>({ direction: "up" });
  const subRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 80,
  });
  const ctaRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 280,
  });

  return (
    <section
      id="sponsors"
      className="relative section-padding px-6 bg-card overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(139,0,0,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-12" />

        {/* Heading */}
        <h2
          ref={headingRef}
          className="font-display text-4xl md:text-6xl font-black uppercase tracking-tight text-foreground mb-3 heading-section"
        >
          Partners
        </h2>
        <p
          ref={subRef}
          className="font-body text-muted-foreground mb-12 max-w-lg"
        >
          Brands that choose Bloody Unicorns don't just sponsor a team — they
          become part of a dominant movement.
        </p>

        {/* 3×3 Grid — each card has its own scroll reveal */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-4"
          data-ocid="sponsors-grid"
        >
          {PLACEHOLDER_SPONSORS.map((sponsor, i) => (
            <SponsorCardItem key={sponsor.id} sponsor={sponsor} index={i} />
          ))}
        </div>

        {/* CTA */}
        <p
          ref={ctaRef}
          className="mt-10 text-center font-mono text-xs text-muted-foreground tracking-widest uppercase"
        >
          All sponsor slots are open —{" "}
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-primary hover:text-foreground transition-smooth underline underline-offset-4"
            data-ocid="sponsors-partner-cta"
          >
            partner with us today
          </button>
        </p>
      </div>
    </section>
  );
}
