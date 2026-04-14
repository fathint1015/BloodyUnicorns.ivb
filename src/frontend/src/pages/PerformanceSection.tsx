import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Stat {
  value: string;
  suffix: string;
  label: string;
  sublabel: string;
}

const STATS: Stat[] = [
  { value: "15", suffix: "", label: "Players", sublabel: "Elite Squad" },
  {
    value: "50",
    suffix: "+",
    label: "Matches",
    sublabel: "Unbreakable Legacy",
  },
  { value: "15", suffix: "+", label: "Multi-Sport", sublabel: "Categories" },
  {
    value: "244K",
    suffix: "+",
    label: "Audience Reach",
    sublabel: "High Engagement",
  },
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "scale",
    delay: index * 120,
  });

  return (
    <div
      ref={ref}
      className="group relative flex flex-col items-center justify-center text-center p-10 border border-border bg-card rounded-sm overflow-hidden"
      style={{
        transition:
          "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "scale(1.03)";
        el.style.borderColor = "oklch(0.54 0.27 29)";
        el.style.boxShadow =
          "0 0 24px oklch(0.54 0.27 29 / 0.5), 0 0 60px oklch(0.54 0.27 29 / 0.18)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "scale(1)";
        el.style.borderColor = "";
        el.style.boxShadow = "";
      }}
      data-ocid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {/* Top-left corner accent — visible on hover */}
      <div className="absolute top-0 left-0 w-7 h-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div
          className="absolute top-0 left-0 w-full h-[2px]"
          style={{ background: "oklch(0.54 0.27 29)" }}
        />
        <div
          className="absolute top-0 left-0 w-[2px] h-full"
          style={{ background: "oklch(0.54 0.27 29)" }}
        />
      </div>

      {/* Bottom-right corner accent — visible on hover */}
      <div className="absolute bottom-0 right-0 w-7 h-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div
          className="absolute bottom-0 right-0 w-full h-[2px]"
          style={{ background: "oklch(0.54 0.27 29)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-[2px] h-full"
          style={{ background: "oklch(0.54 0.27 29)" }}
        />
      </div>

      {/* Inner radial glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.27 0.27 26 / 0.13) 0%, transparent 70%)",
        }}
      />

      {/* Stat number with red glow */}
      <div className="relative z-10 mb-3">
        <span
          className="font-display font-black leading-none tabular-nums"
          style={{
            fontSize: "clamp(3.5rem, 8vw, 5.5rem)",
            color: "oklch(0.54 0.27 29)",
            textShadow:
              "0 0 24px oklch(0.54 0.27 29 / 0.7), 0 0 60px oklch(0.54 0.27 29 / 0.3)",
            fontWeight: 800,
          }}
        >
          {stat.value}
          <span style={{ fontSize: "0.65em" }}>{stat.suffix}</span>
        </span>
      </div>

      {/* Expanding divider */}
      <div
        className="relative z-10 h-px mb-4 group-hover:w-16 transition-all duration-500"
        style={{
          width: "2rem",
          background: "oklch(0.54 0.27 29 / 0.45)",
        }}
      />

      {/* Label — silver */}
      <span
        className="relative z-10 font-mono text-xs tracking-[0.3em] uppercase font-medium block"
        style={{ color: "oklch(0.72 0 0)" }}
      >
        {stat.label}
      </span>

      {/* Sublabel */}
      <span className="relative z-10 font-mono text-xs tracking-widest uppercase text-muted-foreground mt-1 block opacity-55">
        {stat.sublabel}
      </span>
    </div>
  );
}

export function PerformanceSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>({ direction: "up" });
  const subRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 80,
  });

  return (
    <section
      id="performance"
      className="relative py-32 px-6 bg-background overflow-hidden"
    >
      {/* Centered ambient red glow behind stats */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-[700px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.54 0.27 29 / 0.08) 0%, transparent 65%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-16" />

        <div className="text-center mb-18">
          <h2
            ref={headingRef}
            className="heading-section font-display font-black uppercase tracking-tight text-foreground"
          >
            Performance{" "}
            <span className="text-primary text-glow-red">Snapshot</span>
          </h2>
          <p
            ref={subRef}
            className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground mt-5"
          >
            Numbers that define our dominance
          </p>
        </div>

        {/* Stats grid — 1 col mobile, 2x2 desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
