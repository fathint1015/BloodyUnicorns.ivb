import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SiInstagram } from "react-icons/si";

const WE_CREATE = [
  {
    id: "highlights",
    label: "Match Highlights",
    sub: "Cinematic recaps after every game",
  },
  {
    id: "reels",
    label: "Reels & Edits",
    sub: "Short-form content built for virality",
  },
  {
    id: "bts",
    label: "Behind the Scenes",
    sub: "Raw access — training, prep, moments",
  },
];

const AMPLIFIED_THROUGH = [
  {
    id: "ivb",
    label: "IVB Platform",
    sub: "Chennai league network & ecosystem",
    metric: "League-scale",
    href: "https://www.instagram.com/build.with.ivb?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
  {
    id: "invictus",
    label: "Invictus League",
    sub: "Premier sports league by IVB",
    metric: "Multi-Sport",
    href: "https://www.instagram.com/invictus.ivb/",
  },
  {
    id: "owner",
    label: "Team Owner Audience",
    sub: "Direct reach to followers and fans",
    metric: "244K+",
    href: "",
  },
  {
    id: "events",
    label: "Event Coverage",
    sub: "Live and post-match amplification",
    metric: "50+ matches",
    href: "",
  },
];

function CreateRow({
  id,
  label,
  sub,
  index,
}: {
  id: string;
  label: string;
  sub: string;
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "left",
    delay: index * 100,
  });
  return (
    <div
      ref={ref}
      className="group flex items-center gap-4 p-4 border border-border rounded-sm transition-smooth cursor-default"
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,26,26,0.5)";
        el.style.boxShadow = "0 0 8px 1px rgba(255,26,26,0.15)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "";
        el.style.boxShadow = "none";
      }}
      data-ocid={`create-${id}`}
    >
      <div
        className="w-1 h-8 rounded-full flex-shrink-0"
        style={{
          background: "#ff1a1a",
          boxShadow: "0 0 8px 1px rgba(255,26,26,0.3)",
        }}
      />
      <div className="min-w-0">
        <span className="font-display font-black text-sm uppercase tracking-tight text-foreground group-hover:text-primary transition-smooth block">
          {label}
        </span>
        <span className="font-body text-xs text-muted-foreground mt-0.5 block">
          {sub}
        </span>
      </div>
    </div>
  );
}

function AmplifyRow({
  id,
  label,
  sub,
  metric,
  href,
  index,
}: {
  id: string;
  label: string;
  sub: string;
  metric: string;
  href: string;
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "left",
    delay: index * 100,
  });

  const inner = (
    <>
      {/* Red top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-primary opacity-30 group-hover:opacity-100 transition-smooth" />

      <div className="flex-1 min-w-0">
        <span className="font-display font-black text-sm uppercase tracking-tight text-foreground group-hover:text-primary transition-smooth block">
          {label}
        </span>
        <span className="font-body text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
          {href && (
            <SiInstagram
              size={10}
              className="flex-shrink-0 opacity-50"
              aria-hidden="true"
            />
          )}
          {sub}
        </span>
      </div>

      {/* Metric badge */}
      <span className="font-mono text-xs tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-sm flex-shrink-0 whitespace-nowrap">
        {metric}
      </span>
    </>
  );

  const sharedStyle: React.CSSProperties = {
    border: "1px solid oklch(0.54 0.27 29 / 0.4)",
    background: "oklch(0.12 0 0)",
  };

  const sharedClassName =
    "group relative flex items-center gap-4 p-4 rounded-sm transition-smooth overflow-hidden";

  if (href) {
    return (
      <a
        ref={ref as unknown as React.RefObject<HTMLAnchorElement>}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClassName}
        style={sharedStyle}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.boxShadow =
            "0 0 8px 1px rgba(255,26,26,0.2)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
        }}
        data-ocid={`amplify-${id}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <div
      ref={ref}
      className={`${sharedClassName} cursor-default`}
      style={sharedStyle}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 0 8px 1px rgba(255,26,26,0.2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
      data-ocid={`amplify-${id}`}
    >
      {inner}
    </div>
  );
}

export function SocialMediaSection() {
  const headingRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const subRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 100,
  });

  return (
    <section
      id="social-media"
      className="relative section-padding px-6 bg-background overflow-hidden"
    >
      {/* Ambient background glow — red, low opacity */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(139,0,0,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      {/* Bottom glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-32 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom, oklch(0.54 0.27 29 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section divider */}
        <div className="h-px w-full bg-border mb-14" />

        {/* Heading block */}
        <div ref={headingRef} className="mb-4">
          <p className="font-mono text-xs tracking-[0.4em] uppercase text-primary mb-4">
            Content
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-foreground leading-none heading-section">
            SOCIAL MEDIA
            <br />
            <span className="text-primary text-glow-red">POWER</span>
          </h2>
        </div>

        <p
          ref={subRef}
          className="font-display text-xl md:text-2xl font-bold text-silver mb-16"
        >
          Content is our biggest advantage.
        </p>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {/* We Create */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-border" />
              <span className="font-mono text-xs tracking-[0.4em] uppercase text-primary whitespace-nowrap">
                We Create
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="space-y-3">
              {WE_CREATE.map((item, i) => (
                <CreateRow
                  key={item.id}
                  id={item.id}
                  label={item.label}
                  sub={item.sub}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* Amplified Through */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-border" />
              <span className="font-mono text-xs tracking-[0.4em] uppercase text-primary whitespace-nowrap">
                Amplified Through
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="space-y-3">
              {AMPLIFIED_THROUGH.map((item, i) => (
                <AmplifyRow
                  key={item.id}
                  id={item.id}
                  label={item.label}
                  sub={item.sub}
                  metric={item.metric}
                  href={item.href}
                  index={i}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-16 text-center">
          <div className="section-divider mb-10" />
          <p className="font-display text-base md:text-lg font-bold uppercase tracking-[0.2em] text-muted-foreground mb-8">
            Every match is content.{" "}
            <span className="text-primary">Every moment is amplified.</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/bloodyunicorns_ivb?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 border border-primary/40 text-primary font-mono text-xs tracking-widest uppercase rounded-sm transition-all duration-200 hover:border-primary hover:shadow-[0_0_14px_3px_rgba(255,26,26,0.3)]"
              data-ocid="social-instagram-cta"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @bloodyunicorns_ivb
            </a>
            <a
              href="https://www.instagram.com/invictus.ivb/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 border border-border text-muted-foreground font-mono text-xs tracking-widest uppercase rounded-sm transition-all duration-200 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_10px_2px_rgba(255,26,26,0.2)]"
              data-ocid="social-invictus-cta"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @invictus.ivb
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
