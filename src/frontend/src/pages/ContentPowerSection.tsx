import { useScrollReveal } from "@/hooks/useScrollReveal";

interface ContentBlock {
  headline: string;
  body: string;
  icon: string;
  tag: string;
}

const CONTENT_BLOCKS: ContentBlock[] = [
  {
    icon: "🎬",
    tag: "01 — Capture",
    headline: "Every match is content.",
    body: "From warm-up to final whistle — every moment is captured, crafted, and deployed for maximum impact.",
  },
  {
    icon: "📡",
    tag: "02 — Amplify",
    headline: "Every moment is amplified.",
    body: "Our distribution network stretches far beyond the arena — reaching audiences that don't just watch, they engage.",
  },
  {
    icon: "⚡",
    tag: "03 — Perform",
    headline: "We don't just play — we perform.",
    body: "Every action is brand-worthy. Every play is a headline. Every game is a content engine.",
  },
];

function ContentBlockCard({
  block,
  index,
}: { block: ContentBlock; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: index === 0 ? "left" : index === 2 ? "right" : "up",
    delay: index * 130,
  });

  return (
    <div
      ref={ref}
      className="group relative flex flex-col p-7 border border-border bg-card rounded-sm overflow-hidden transition-smooth"
      style={{ cursor: "default" }}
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
      data-ocid={`content-block-${index + 1}`}
    >
      {/* Hover tint */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.27 0.27 26 / 0.08) 0%, transparent 60%)",
        }}
      />

      {/* Tag */}
      <span className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-5 block">
        {block.tag}
      </span>

      {/* Icon */}
      <span className="text-4xl mb-5 block" aria-hidden="true">
        {block.icon}
      </span>

      {/* Headline */}
      <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-3 leading-tight heading-section">
        {block.headline}
      </h3>

      {/* Body */}
      <p className="font-body text-sm text-muted-foreground leading-relaxed flex-1">
        {block.body}
      </p>

      {/* Bottom accent line — animates on hover */}
      <div className="mt-6 h-px w-8 bg-primary/40 group-hover:w-full transition-all duration-700" />
    </div>
  );
}

export function ContentPowerSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>({ direction: "up" });
  const subRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 80,
  });
  const taglineRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 160,
  });

  return (
    <section
      id="content-power"
      className="relative section-padding px-6 bg-background overflow-hidden"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, oklch(0.54 0.27 29 / 0.04) 0px, transparent 1px, transparent 80px, oklch(0.54 0.27 29 / 0.04) 80px), repeating-linear-gradient(0deg, oklch(0.54 0.27 29 / 0.03) 0px, transparent 1px, transparent 80px, oklch(0.54 0.27 29 / 0.03) 80px)",
        }}
      />

      {/* Large decorative background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display text-[200px] md:text-[280px] font-black uppercase tracking-tighter text-primary/[0.025] leading-none whitespace-nowrap">
          CONTENT
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-14" />

        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            ref={headingRef}
            className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight text-foreground leading-none heading-section"
          >
            Content <span className="text-primary text-glow-red">Power</span>
          </h2>
          <p
            ref={subRef}
            className="font-display text-xl md:text-2xl text-silver font-semibold mt-4"
          >
            Built for attention.
          </p>
        </div>

        {/* Content blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {CONTENT_BLOCKS.map((block, i) => (
            <ContentBlockCard key={block.tag} block={block} index={i} />
          ))}
        </div>

        {/* Bottom tagline */}
        <div ref={taglineRef} className="text-center">
          <div className="section-divider mb-10" />
          <p className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight text-foreground">
            We don't just play —{" "}
            <span className="text-primary text-glow-red">we perform.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
