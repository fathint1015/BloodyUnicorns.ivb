import { useScrollReveal } from "@/hooks/useScrollReveal";

const PILLARS = [
  { label: "Aggression", desc: "We attack every challenge head-on." },
  { label: "Discipline", desc: "Precision in every play, every move." },
  { label: "Execution", desc: "Ideas mean nothing without results." },
];

function PillarCard({
  pillar,
  index,
}: {
  pillar: (typeof PILLARS)[0];
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: index * 100,
  });

  return (
    <div
      ref={ref}
      className="group flex items-start gap-4 p-5 rounded-sm border transition-smooth"
      style={{
        borderColor: "rgba(255,26,26,0.15)",
        background: "rgba(255,26,26,0.03)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,26,26,0.5)";
        el.style.boxShadow = "0 0 10px rgba(255,26,26,0.15)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,26,26,0.15)";
        el.style.boxShadow = "none";
      }}
    >
      <span
        className="font-mono text-xs tracking-widest mt-0.5 flex-shrink-0"
        style={{ color: "#ff1a1a", minWidth: "1.5rem" }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <p
          className="font-display font-bold uppercase tracking-wider text-foreground mb-1 heading-section"
          style={{ fontSize: "0.9rem" }}
        >
          {pillar.label}
        </p>
        <p
          className="font-body text-sm leading-relaxed text-silver"
          style={{ opacity: 0.8 }}
        >
          {pillar.desc}
        </p>
      </div>
    </div>
  );
}

export function WhoWeAreSection() {
  const sectionNumRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const titleRef = useScrollReveal<HTMLHeadingElement>({
    direction: "up",
    delay: 80,
  });
  const introRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 160,
  });
  const bodyRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 240,
  });
  const taglineRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 340,
  });

  return (
    <section
      id="who-we-are"
      className="relative section-padding px-6"
      style={{
        background:
          "linear-gradient(180deg, #0a0a0a 0%, #0e0505 60%, #0a0a0a 100%)",
      }}
    >
      {/* Top divider */}
      <div className="section-divider mb-20 max-w-5xl mx-auto" />

      <div className="max-w-5xl mx-auto">
        {/* Section divider */}
        <div
          ref={sectionNumRef}
          className="h-px w-full bg-border opacity-40 mb-10"
        />

        {/* Heading */}
        <h2
          ref={titleRef}
          className="font-display font-black uppercase tracking-tight text-foreground mb-10 heading-section"
          style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: 1 }}
        >
          Who We Are
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left — copy */}
          <div className="space-y-6">
            <p
              ref={introRef}
              className="font-body text-lg md:text-xl leading-relaxed text-silver"
              style={{ opacity: 0.8 }}
            >
              Bloody Unicorns is a high-performance, content-driven team
              competing in{" "}
              <span style={{ color: "#ff1a1a", fontWeight: 600 }}>
                Invictus
              </span>
              , a multi-category league by IVB.
            </p>
            <p
              ref={bodyRef}
              className="font-body text-lg md:text-xl leading-relaxed text-silver"
              style={{ opacity: 0.8 }}
            >
              We are built on{" "}
              <span className="text-foreground font-bold">
                aggression, discipline, and execution
              </span>{" "}
              — combining competitive excellence with digital influence.
            </p>

            {/* Accent bar + tagline */}
            <div ref={taglineRef} className="flex items-center gap-5 pt-4">
              <div
                className="w-14 h-0.5 glow-red-sm"
                style={{ background: "#ff1a1a" }}
              />
              <span
                className="font-mono text-sm tracking-[0.5em] uppercase font-bold"
                style={{ color: "#ff1a1a" }}
              >
                #FEAR THE MYTH
              </span>
            </div>
          </div>

          {/* Right — pillars */}
          <div className="space-y-4">
            {PILLARS.map((pillar, i) => (
              <PillarCard key={pillar.label} pillar={pillar} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider mt-20 max-w-5xl mx-auto" />
    </section>
  );
}
