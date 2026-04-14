import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { HighlightCard } from "@/types";

const PLACEHOLDER_HIGHLIGHTS: HighlightCard[] = [
  {
    id: "1",
    title: "Highlight 01",
    description: "Season opener — Bloody Unicorns vs The Rivals",
  },
  {
    id: "2",
    title: "Highlight 02",
    description: "Championship run — multi-sport dominance",
  },
  {
    id: "3",
    title: "Highlight 03",
    description: "Esports takeover — Valorant tournament finals",
  },
  {
    id: "4",
    title: "Highlight 04",
    description: "Cricket match — precision and aggression on field",
  },
  {
    id: "5",
    title: "Highlight 05",
    description: "Behind the scenes — team culture and prep",
  },
  {
    id: "6",
    title: "Highlight 06",
    description: "Content power — our biggest moments captured",
  },
];

function HighlightItem({
  card,
  index,
}: {
  card: HighlightCard;
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: index * 80,
  });

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden border border-border rounded-sm"
      style={{
        transition:
          "border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,26,26,0.6)";
        el.style.boxShadow = "0 0 12px 2px rgba(255,26,26,0.3)";
        el.style.transform = "scale(1.03)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "";
        el.style.boxShadow = "none";
        el.style.transform = "scale(1)";
      }}
      data-ocid={`highlight-card-${card.id}`}
    >
      {/* 16:9 placeholder thumbnail */}
      <div
        className="relative w-full overflow-hidden"
        style={{ paddingBottom: "56.25%" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(20,8,8,0.95) 0%, rgba(10,10,10,1) 100%)",
          }}
        >
          {card.thumbnailUrl ? (
            <img
              src={card.thumbnailUrl}
              alt={card.title}
              className="w-full h-full object-cover opacity-70 absolute inset-0"
            />
          ) : (
            /* Decorative background grid lines */
            <svg
              className="absolute inset-0 w-full h-full opacity-5"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id={`grid-${card.id}`}
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#grid-${card.id})`} />
            </svg>
          )}

          {/* Red play button — pulses subtly */}
          <div
            className="relative z-10 w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center group-hover:scale-110"
            style={{
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              animation: "play-pulse 2.5s ease-in-out infinite",
            }}
          >
            <svg
              className="w-6 h-6 text-primary ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>

          {/* Hover overlay */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth"
            style={{ background: "rgba(139,0,0,0.12)" }}
          />

          {/* Corner brackets */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-primary/50 group-hover:border-primary transition-smooth" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-primary/50 group-hover:border-primary transition-smooth" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-primary/50 group-hover:border-primary transition-smooth" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-primary/50 group-hover:border-primary transition-smooth" />
        </div>
      </div>

      {/* Card info */}
      <div
        className="p-4"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,4,4,0.95) 0%, rgba(10,10,10,1) 100%)",
        }}
      >
        <h3 className="font-display font-bold text-sm uppercase tracking-widest text-foreground mb-1 truncate group-hover:text-primary transition-smooth">
          {card.title}
        </h3>
        <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {card.description}
        </p>
        <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-smooth">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="font-mono text-[10px] text-primary tracking-widest uppercase">
            Watch
          </span>
        </div>
      </div>
    </div>
  );
}

export function HighlightsSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>({ direction: "up" });
  const subRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 80,
  });

  return (
    <section
      id="highlights"
      className="relative section-padding px-6 bg-background overflow-hidden"
    >
      {/* Pulse keyframe for play buttons */}
      <style>{`
        @keyframes play-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255,26,26,0); }
          50% { box-shadow: 0 0 0 6px rgba(255,26,26,0.15); }
        }
      `}</style>

      {/* Ambient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(139,0,0,0.07) 0%, transparent 55%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-12" />

        {/* Heading */}
        <h2
          ref={headingRef}
          className="font-display text-4xl md:text-6xl font-black uppercase tracking-tight text-foreground mb-3 heading-section"
        >
          Highlights
        </h2>
        <p
          ref={subRef}
          className="font-body text-muted-foreground mb-12 max-w-lg"
        >
          Every match is content. Every moment is amplified.
        </p>

        {/* 3-col desktop / 2-col tablet / 1-col mobile */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="highlights-grid"
        >
          {PLACEHOLDER_HIGHLIGHTS.map((card, i) => (
            <HighlightItem key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
