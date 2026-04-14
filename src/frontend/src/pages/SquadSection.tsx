import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Player {
  id: string;
  name: string;
  no: string;
  tagline: string;
  imageUrl?: string;
  /** hue shift in degrees added to base red, creating subtle per-player identity */
  hueOffset: number;
  /** lightness of the secondary gradient stop (0.06 – 0.18) */
  depthL: number;
  /** pattern: "grid" | "diagonal" | "hex" | "dots" */
  pattern: "grid" | "diagonal" | "hex" | "dots";
}

const PLAYERS: Player[] = [
  {
    id: "1",
    name: "Pratik (Coach)",
    no: "08",
    tagline: "I don't play the game. I control it.",
    hueOffset: 0,
    depthL: 0.08,
    pattern: "grid",
  },
  {
    id: "2",
    name: "Shabaz",
    no: "07",
    tagline: "I don't chase wins. I end games.",
    imageUrl: "/assets/players/shabaz.png",
    hueOffset: -6,
    depthL: 0.1,
    pattern: "diagonal",
  },
  {
    id: "3",
    name: "Vedant",
    no: "05",
    tagline: "Chaos isn't luck. It's controlled.",
    imageUrl: "/assets/players/vedant.png",
    hueOffset: 8,
    depthL: 0.07,
    pattern: "dots",
  },
  {
    id: "4",
    name: "Fathin",
    no: "18",
    tagline: "The game ends when I say it does.",
    imageUrl: "/assets/players/fathin.png",
    hueOffset: -10,
    depthL: 0.12,
    pattern: "hex",
  },
  {
    id: "5",
    name: "Nehan",
    no: "09",
    tagline: "Calm mind. Violent execution.",
    imageUrl: "/assets/players/nehan.png",
    hueOffset: 4,
    depthL: 0.09,
    pattern: "grid",
  },
  {
    id: "6",
    name: "Kshitij",
    no: "11",
    tagline: "You make moves. I make endings.",
    imageUrl: "/assets/players/kshitij.png",
    hueOffset: -4,
    depthL: 0.11,
    pattern: "diagonal",
  },
  {
    id: "7",
    name: "Archit",
    no: "10",
    tagline: "One mistake is all I need.",
    imageUrl: "/assets/players/archit.png",
    hueOffset: 12,
    depthL: 0.08,
    pattern: "dots",
  },
  {
    id: "8",
    name: "Armaan",
    no: "01",
    tagline: "No mercy. No mistakes.",
    imageUrl: "/assets/players/armaan.png",
    hueOffset: -8,
    depthL: 0.14,
    pattern: "hex",
  },
  {
    id: "9",
    name: "Prerak",
    no: "17",
    tagline: "You react. I decide.",
    imageUrl: "/assets/players/prerak.png",
    hueOffset: 6,
    depthL: 0.1,
    pattern: "grid",
  },
  {
    id: "10",
    name: "Rasheed",
    no: "15",
    tagline: "Built for pressure. Trained for war.",
    imageUrl: "/assets/players/rasheed.png",
    hueOffset: -12,
    depthL: 0.09,
    pattern: "diagonal",
  },
  {
    id: "11",
    name: "Sambhav",
    no: "04",
    tagline: "Silence before impact.",
    imageUrl: "/assets/players/sambhav.png",
    hueOffset: 2,
    depthL: 0.13,
    pattern: "dots",
  },
  {
    id: "12",
    name: "Sandeep",
    no: "12",
    tagline: "Every second counts. I take all of them.",
    imageUrl: "/assets/players/sandeep.png",
    hueOffset: -2,
    depthL: 0.07,
    pattern: "hex",
  },
  {
    id: "13",
    name: "Omar",
    no: "16",
    tagline: "Not here to try. Here to finish.",
    imageUrl: "/assets/players/omar.png",
    hueOffset: 10,
    depthL: 0.11,
    pattern: "grid",
  },
  {
    id: "14",
    name: "Fiza",
    no: "03",
    tagline: "Precision is power.",
    imageUrl: "/assets/players/fiza.png",
    hueOffset: -6,
    depthL: 0.15,
    pattern: "diagonal",
  },
];

/** Returns an inline-SVG data URL for each geometric pattern type */
function getPatternBg(pattern: Player["pattern"], hue: number): string {
  const col = `oklch(0.54 0.27 ${hue} / 0.12)`;
  const colEncoded = encodeURIComponent(col);

  if (pattern === "grid") {
    return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Cpath d='M28 0v28M0 0h28' stroke='${colEncoded}' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`;
  }
  if (pattern === "diagonal") {
    return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Cline x1='0' y1='24' x2='24' y2='0' stroke='${colEncoded}' stroke-width='0.6'/%3E%3C/svg%3E")`;
  }
  if (pattern === "dots") {
    return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18'%3E%3Ccircle cx='9' cy='9' r='1' fill='${colEncoded}'/%3E%3C/svg%3E")`;
  }
  // hex
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='46'%3E%3Cpolygon points='20,1 39,11.5 39,34.5 20,45 1,34.5 1,11.5' stroke='${colEncoded}' stroke-width='0.6' fill='none'/%3E%3C/svg%3E")`;
}

function PlayerCard({ player, index }: { player: Player; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: index * 70,
  });

  const hue = 29 + player.hueOffset;
  const primaryColor = `oklch(0.54 0.27 ${hue})`;
  const dimColor = `oklch(${player.depthL} 0.04 ${hue})`;

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-sm border border-white/10 bg-card cursor-default flex flex-col"
      style={{
        transition:
          "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "scale(1.05)";
        el.style.borderColor = primaryColor;
        el.style.boxShadow = `0 0 18px ${primaryColor.replace(")", " / 0.55)")}, 0 0 40px ${primaryColor.replace(")", " / 0.2)")}`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "scale(1)";
        el.style.borderColor = "";
        el.style.boxShadow = "";
      }}
      data-ocid={`squad-player-${player.id}`}
    >
      {/* ── Portrait zone — top 62% ── */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{ height: "62%" }}
      >
        {player.imageUrl ? (
          /* Real player photo */
          <>
            <img
              src={player.imageUrl}
              alt={player.name}
              className="absolute inset-0 w-full h-full object-cover object-top"
              style={{ zIndex: 1 }}
            />
            {/* Dark overlay so decorative elements stay visible */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(160deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.05) 60%, transparent 100%)",
                zIndex: 2,
              }}
            />
          </>
        ) : (
          /* CSS trading card fallback */
          <>
            {/* Main deep gradient — unique per player */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(160deg, oklch(0.22 0.14 ${hue}) 0%, oklch(0.10 0.06 ${hue}) 45%, ${dimColor} 100%)`,
              }}
            />

            {/* Secondary diagonal accent from top-right */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background: `linear-gradient(220deg, oklch(0.18 0.20 ${hue} / 0.6) 0%, transparent 55%)`,
              }}
            />

            {/* Geometric pattern overlay */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: getPatternBg(player.pattern, hue),
                backgroundRepeat: "repeat",
                opacity: 0.7,
              }}
            />

            {/* Central radial glow behind number */}
            <div
              className="absolute"
              style={{
                width: "160px",
                height: "160px",
                borderRadius: "50%",
                background: `radial-gradient(circle, oklch(0.54 0.27 ${hue} / 0.28) 0%, transparent 70%)`,
                filter: "blur(20px)",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />

            {/* Hero jersey number */}
            <span
              className="font-display font-black relative z-10 select-none leading-none"
              style={{
                fontSize: "clamp(4rem, 7vw, 5.5rem)",
                color: primaryColor,
                textShadow: `0 0 30px ${primaryColor.replace(")", " / 0.75)")}, 0 0 80px ${primaryColor.replace(")", " / 0.30)")}`,
                letterSpacing: "-0.03em",
              }}
            >
              {player.no}
            </span>
          </>
        )}

        {/* BLOODY UNICORNS watermark — bottom of image zone */}
        <div
          className="absolute bottom-3 left-0 right-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 10 }}
        >
          <span
            className="font-mono font-bold tracking-[0.35em] uppercase select-none"
            style={{
              fontSize: "0.5rem",
              color: `oklch(0.54 0.27 ${hue} / 0.5)`,
              letterSpacing: "0.35em",
            }}
          >
            BLOODY UNICORNS
          </span>
        </div>

        {/* Red-stripe accent on left edge */}
        <div
          className="absolute left-0 top-0 bottom-0 w-[3px]"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${primaryColor} 40%, ${primaryColor} 60%, transparent 100%)`,
            opacity: 0.7,
            zIndex: 10,
          }}
        />

        {/* Badge top-left */}
        <div className="absolute top-3 left-3" style={{ zIndex: 20 }}>
          <div
            className="px-2 py-0.5 rounded-sm"
            style={{ background: primaryColor }}
          >
            <span className="font-mono text-xs font-bold text-white tracking-wider">
              #{player.no}
            </span>
          </div>
        </div>

        {/* Corner accent on hover — bottom-right */}
        <div
          className="absolute bottom-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ zIndex: 10 }}
        >
          <div
            className="absolute bottom-0 right-0 w-full h-0.5"
            style={{ background: primaryColor }}
          />
          <div
            className="absolute bottom-0 right-0 w-0.5 h-full"
            style={{ background: primaryColor }}
          />
        </div>

        {/* Bottom fade into card strip */}
        <div
          className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
          style={{
            background: "linear-gradient(to top, oklch(0.12 0 0), transparent)",
            zIndex: 10,
          }}
        />
      </div>

      {/* ── Info strip — bottom 38% ── */}
      <div className="px-4 py-3 border-t border-white/10 flex flex-col justify-center flex-1">
        <p className="font-display font-bold text-sm uppercase tracking-wider text-foreground truncate leading-tight">
          {player.name}
        </p>
        <p
          className="font-mono text-xs tracking-widest uppercase mt-1"
          style={{ color: primaryColor }}
        >
          No. {player.no}
        </p>
        <p
          className="font-body text-xs italic mt-1 leading-snug"
          style={{ color: "rgba(192,192,192,0.65)" }}
        >
          "{player.tagline}"
        </p>
      </div>
    </div>
  );
}

export function SquadSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>({ direction: "up" });
  const subRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 100,
  });

  return (
    <section id="squad" className="relative py-32 px-6 bg-card overflow-hidden">
      {/* Background radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-72 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.27 0.27 26 / 0.13) 0%, transparent 68%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-16" />

        {/* Heading row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <h2
            ref={headingRef}
            className="heading-section font-display font-black uppercase tracking-tight text-foreground leading-none"
          >
            THE <span className="text-primary text-glow-red">SQUAD</span>
          </h2>
          <p
            ref={subRef}
            className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground sm:text-right"
          >
            14 Players · Multi-Sport
          </p>
        </div>

        {/* Player cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          style={{ gridAutoRows: "300px" }}
          data-ocid="squad-grid"
        >
          {PLAYERS.map((player, i) => (
            <PlayerCard key={player.id} player={player} index={i} />
          ))}
        </div>

        {/* Footer note */}
        <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase text-center mt-12 opacity-40">
          Player profiles · Season 2025
        </p>
      </div>
    </section>
  );
}
