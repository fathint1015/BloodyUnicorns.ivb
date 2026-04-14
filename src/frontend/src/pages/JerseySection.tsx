import { useScrollReveal } from "@/hooks/useScrollReveal";

const TEAM_COLORS = [
  { hex: "#ff1a1a", label: "Blood Red" },
  { hex: "#8b0000", label: "Dark Red" },
  { hex: "#c0c0c0", label: "Silver" },
  { hex: "#0a0a0a", label: "Black", border: true },
];

export function JerseySection() {
  const textRef = useScrollReveal<HTMLDivElement>({ direction: "left" });
  const imageRef = useScrollReveal<HTMLDivElement>({
    direction: "right",
    delay: 100,
  });

  return (
    <section
      id="jersey"
      className="relative section-padding px-6 bg-card overflow-hidden"
    >
      {/* Background glow — right side */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.27 0.27 26 / 0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      {/* Background glow — left side */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.27 0.27 26 / 0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-14" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Text column */}
          <div ref={textRef} className="pb-8 lg:pb-0">
            <p className="font-mono text-xs tracking-[0.4em] uppercase text-primary mb-4">
              Team Kit — Season 2025
            </p>

            <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight text-foreground leading-none mb-2 heading-section">
              THE
            </h2>
            <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight text-primary text-glow-red leading-none mb-8 heading-display">
              JERSEY
            </h2>

            <div className="space-y-3 mb-10">
              <p className="font-display text-xl md:text-2xl text-silver font-semibold">
                Designed for pressure.
              </p>
              <p className="font-display text-xl md:text-2xl text-silver font-semibold">
                Built for performance.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mt-4 max-w-sm">
                Every detail represents dominance. From the aggressive color
                palette to the precision cut — this is not just a jersey. It's a
                statement.
              </p>
            </div>

            {/* Color swatches with labels */}
            <div className="flex items-end gap-4 flex-wrap">
              {TEAM_COLORS.map((c) => (
                <div
                  key={c.label}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div
                    className="w-10 h-10 rounded-sm transition-smooth hover:scale-110"
                    style={{
                      background: c.hex,
                      border: c.border
                        ? "1px solid rgba(255,255,255,0.15)"
                        : undefined,
                      boxShadow:
                        c.hex === "#ff1a1a"
                          ? "0 0 12px 2px rgba(255,26,26,0.4)"
                          : undefined,
                    }}
                    title={c.label}
                    aria-label={c.label}
                  />
                  <span className="font-mono text-[9px] text-muted-foreground tracking-widest uppercase">
                    {c.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Jersey mockup */}
          <div
            ref={imageRef}
            className="relative flex items-center justify-center"
          >
            {/* Outer glow frame */}
            <div
              className="absolute inset-0 rounded-sm"
              style={{
                boxShadow:
                  "0 0 40px 8px oklch(0.54 0.27 29 / 0.25), 0 0 80px 20px oklch(0.54 0.27 29 / 0.1)",
              }}
            />

            <div
              className="relative w-full overflow-hidden rounded-sm border-red-thin transition-smooth"
              data-ocid="jersey-mockup"
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.boxShadow =
                  "0 0 20px 4px rgba(255,26,26,0.25), 0 0 40px 8px rgba(255,26,26,0.1)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.boxShadow = "none";
              }}
            >
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-7 h-7 z-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-primary" />
                <div className="absolute top-0 left-0 w-0.5 h-full bg-primary" />
              </div>
              <div className="absolute top-0 right-0 w-7 h-7 z-20 pointer-events-none">
                <div className="absolute top-0 right-0 w-full h-0.5 bg-primary" />
                <div className="absolute top-0 right-0 w-0.5 h-full bg-primary" />
              </div>
              <div className="absolute bottom-0 left-0 w-7 h-7 z-20 pointer-events-none">
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
                <div className="absolute bottom-0 left-0 w-0.5 h-full bg-primary" />
              </div>
              <div className="absolute bottom-0 right-0 w-7 h-7 z-20 pointer-events-none">
                <div className="absolute bottom-0 right-0 w-full h-0.5 bg-primary" />
                <div className="absolute bottom-0 right-0 w-0.5 h-full bg-primary" />
              </div>

              <img
                src="/assets/generated/jersey-mockup.dim_800x600.jpg"
                alt="Bloody Unicorns team jersey — Season 2025"
                className="w-full h-[420px] object-cover"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  target.style.display = "none";
                  const fallback =
                    target.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />

              {/* Fallback placeholder */}
              <div
                className="hidden w-full h-[420px] items-center justify-center flex-col gap-4"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.15 0.05 29 / 0.8), oklch(0.08 0 0))",
                }}
              >
                <span className="font-display text-4xl font-black text-primary/40 uppercase tracking-widest">
                  BU
                </span>
                <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
                  Jersey Reveal Coming Soon
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
