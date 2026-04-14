import { useScrollReveal } from "@/hooks/useScrollReveal";

const SPORT_GROUPS = [
  {
    category: "Physical",
    color: "#ff1a1a",
    borderColor: "rgba(255,26,26,0.3)",
    bgColor: "rgba(255,26,26,0.04)",
    sports: [
      { name: "Cricket", icon: "🏏" },
      { name: "Football", icon: "⚽" },
      { name: "Badminton", icon: "🏸" },
      { name: "Table Tennis", icon: "🏓" },
      { name: "Pickleball", icon: "🎾" },
    ],
  },
  {
    category: "Mind Sports",
    color: "#c0c0c0",
    borderColor: "rgba(192,192,192,0.2)",
    bgColor: "rgba(192,192,192,0.03)",
    sports: [
      { name: "Chess", icon: "♟️" },
      { name: "Carrom", icon: "🎯" },
    ],
  },
  {
    category: "Esports",
    color: "#ff4444",
    borderColor: "rgba(255,68,68,0.3)",
    bgColor: "rgba(255,68,68,0.04)",
    sports: [
      { name: "Valorant", icon: "🎮" },
      { name: "Free Fire", icon: "🔥" },
      { name: "FIFA", icon: "⚽" },
    ],
  },
  {
    category: "Creative",
    color: "#aaaaaa",
    borderColor: "rgba(170,170,170,0.15)",
    bgColor: "rgba(170,170,170,0.02)",
    sports: [
      { name: "Content Creation", icon: "📱" },
      { name: "Photography", icon: "📸" },
      { name: "Pitching", icon: "💡" },
    ],
  },
];

function SportGroupCard({
  group,
  index,
}: {
  group: (typeof SPORT_GROUPS)[0];
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: index * 100,
  });

  return (
    <div
      ref={ref}
      className="p-5 rounded-sm transition-smooth"
      style={{
        border: `1px solid ${group.borderColor}`,
        background: group.bgColor,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = group.color;
        el.style.boxShadow = `0 0 14px ${group.color}33`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = group.borderColor;
        el.style.boxShadow = "none";
      }}
    >
      {/* Group label */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ background: group.color }}
        />
        <span
          className="font-mono text-xs tracking-[0.4em] uppercase"
          style={{ color: group.color, opacity: 0.8 }}
        >
          {group.category}
        </span>
        <div
          className="h-px flex-1 opacity-20"
          style={{ background: group.color }}
        />
      </div>

      {/* Sport chips */}
      <div className="flex flex-wrap gap-3">
        {group.sports.map((sport, si) => (
          <div
            key={sport.name}
            className="group flex items-center gap-2.5 px-4 py-3 rounded-sm cursor-default transition-smooth"
            style={{
              border: `1px solid ${group.borderColor}`,
              background: "rgba(0,0,0,0.3)",
              transitionDelay: `${si * 50}ms`,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLDivElement;
              el.style.borderColor = group.color;
              el.style.boxShadow = `0 0 10px ${group.color}33`;
              el.style.background = `${group.color}10`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLDivElement;
              el.style.borderColor = group.borderColor;
              el.style.boxShadow = "none";
              el.style.background = "rgba(0,0,0,0.3)";
            }}
          >
            <span className="text-lg leading-none">{sport.icon}</span>
            <span
              className="font-mono text-xs tracking-wider uppercase font-medium"
              style={{ color: group.color }}
            >
              {sport.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompeteInSection() {
  const numRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const headingRef = useScrollReveal<HTMLHeadingElement>({
    direction: "up",
    delay: 80,
  });
  const subheadRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 160,
  });

  return (
    <section
      id="compete-in"
      className="relative section-padding px-6"
      style={{ background: "#0a0a0a" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(139,0,0,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section divider */}
        <div ref={numRef} className="h-px w-full bg-border opacity-40 mb-14" />

        <h2
          ref={headingRef}
          className="font-display font-black uppercase tracking-tight text-foreground mb-4 heading-section"
          style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: 1 }}
        >
          What We Compete In
        </h2>
        <p
          ref={subheadRef}
          className="font-body text-base mb-14 max-w-lg text-silver"
          style={{ opacity: 0.65 }}
        >
          Multi-category. Every arena. Total dominance.
        </p>

        {/* Sport groups grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SPORT_GROUPS.map((group, gi) => (
            <SportGroupCard key={group.category} group={group} index={gi} />
          ))}
        </div>

        {/* Bottom stat strip */}
        <div
          className="mt-16 flex flex-wrap gap-6 items-center justify-between p-6 rounded-sm"
          style={{
            border: "1px solid rgba(255,26,26,0.15)",
            background: "rgba(255,26,26,0.03)",
          }}
        >
          {[
            { value: "15+", label: "Sport Categories" },
            { value: "13", label: "Disciplines" },
            { value: "Multi-Sport", label: "Team Structure" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-3">
              <span
                className="font-display font-black text-3xl"
                style={{ color: "#ff1a1a" }}
              >
                {stat.value}
              </span>
              <span className="font-mono text-xs tracking-widest uppercase text-silver opacity-55">
                {stat.label}
              </span>
            </div>
          ))}
          <div className="flex items-center gap-3">
            <div className="w-8 h-0.5" style={{ background: "#ff1a1a" }} />
            <span
              className="font-mono text-xs tracking-[0.5em] uppercase"
              style={{ color: "#ff1a1a", opacity: 0.7 }}
            >
              #FEAR THE MYTH
            </span>
          </div>
        </div>
      </div>

      <div className="section-divider mt-20 max-w-6xl mx-auto" />
    </section>
  );
}
