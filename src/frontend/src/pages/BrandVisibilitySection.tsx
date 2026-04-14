import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Building2,
  Film,
  MapPin,
  Megaphone,
  Share2,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const VISIBILITY_BLOCKS: {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    id: "matchday",
    icon: Trophy,
    title: "Matchday Presence",
    description:
      "Jersey branding, event activations, and on-ground visibility across every match.",
  },
  {
    id: "digital",
    icon: Film,
    title: "Digital Content",
    description:
      "Reels, highlights, and edits distributed across all major platforms.",
  },
  {
    id: "social",
    icon: Share2,
    title: "Social Media Amplification",
    description: "Consistent brand presence across team and partner channels.",
  },
  {
    id: "reach",
    icon: Megaphone,
    title: "Team Owner's Platform",
    description:
      "244K+ audience reach through Mano's public channels and content.",
  },
  {
    id: "ivb",
    icon: Building2,
    title: "IVB Ecosystem",
    description:
      "Chennai league network, event attendees, and IVB's growing community.",
  },
  {
    id: "mall",
    icon: MapPin,
    title: "On-Ground Campaigns",
    description:
      "Mall activations with direct consumer engagement and brand recall.",
  },
];

function VisibilityBlock({
  id,
  icon: Icon,
  title,
  description,
  index,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}) {
  const blockRef = useScrollReveal<HTMLDivElement>({
    direction: "left",
    delay: index * 100,
  });

  return (
    <div
      ref={blockRef}
      className="group relative p-6 rounded-sm transition-smooth cursor-default overflow-hidden"
      style={{
        background: "oklch(0.12 0 0)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderLeft: "4px solid rgba(255,26,26,0.35)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,26,26,0.6)";
        el.style.borderLeftColor = "#ff1a1a";
        el.style.boxShadow = "0 0 8px 1px rgba(255,26,26,0.18)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,255,255,0.08)";
        el.style.borderLeftColor = "rgba(255,26,26,0.35)";
        el.style.boxShadow = "none";
      }}
      data-ocid={`visibility-block-${id}`}
    >
      {/* Icon */}
      <div
        className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-sm transition-smooth"
        style={{
          background: "rgba(255,26,26,0.08)",
          border: "1px solid rgba(255,26,26,0.2)",
        }}
      >
        <Icon size={18} style={{ color: "#ff1a1a" }} />
      </div>

      {/* Title */}
      <h3 className="font-display font-black text-base uppercase tracking-tight text-foreground mb-2 heading-section transition-smooth group-hover:text-primary">
        {title}
      </h3>

      {/* Description — 2 lines max */}
      <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2">
        {description}
      </p>
    </div>
  );
}

export function BrandVisibilitySection() {
  const headingRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const closingRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: VISIBILITY_BLOCKS.length * 100 + 120,
  });

  return (
    <section
      id="brand-visibility"
      className="relative py-28 px-6 bg-background overflow-hidden"
    >
      {/* Decorative corner accent */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(255,26,26,0.07) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-14" />

        {/* Heading */}
        <div ref={headingRef} className="mb-16">
          {/* Sub-label above heading */}
          <p
            className="font-mono text-xs tracking-[0.55em] uppercase mb-3"
            style={{ color: "rgba(192,192,192,0.5)" }}
          >
            Exposure Channels
          </p>
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-primary mb-4">
            Visibility
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tighter text-foreground leading-none heading-section">
            BRAND
            <br />
            <span className="text-primary text-glow-red">VISIBILITY</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-6 leading-relaxed max-w-md">
            Every touchpoint we own becomes a dedicated platform for your brand.
          </p>
        </div>

        {/* 2-column feature block grid: 3 per column on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {VISIBILITY_BLOCKS.map((block, i) => (
            <VisibilityBlock
              key={block.id}
              id={block.id}
              icon={block.icon}
              title={block.title}
              description={block.description}
              index={i}
            />
          ))}
        </div>

        {/* Closing statement */}
        <p
          ref={closingRef}
          className="font-display text-lg md:text-xl font-bold text-silver leading-relaxed border-l-2 border-primary pl-5"
        >
          This ensures repeated exposure and{" "}
          <span className="text-primary text-glow-red">strong recall.</span>
        </p>
      </div>
    </section>
  );
}
