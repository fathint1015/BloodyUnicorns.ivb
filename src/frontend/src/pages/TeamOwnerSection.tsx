import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SiInstagram } from "react-icons/si";

export function TeamOwnerSection() {
  const numRef = useScrollReveal<HTMLDivElement>({ direction: "fade" });
  const headingRef = useScrollReveal<HTMLDivElement>({ direction: "up" });
  const imageRef = useScrollReveal<HTMLDivElement>({
    direction: "scale",
    delay: 120,
  });
  const bioRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 200,
  });
  const quoteRef = useScrollReveal<HTMLQuoteElement>({
    direction: "scale",
    delay: 340,
  });

  return (
    <section
      id="team-owner"
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "#0d0909" }}
    >
      {/* Ambient glow — top right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 10%, rgba(139,0,0,0.14) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />
      {/* Bottom left faint glow */}
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 90%, rgba(255,26,26,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section divider */}
        <div ref={numRef} className="h-px w-full bg-border opacity-40 mb-16" />

        {/* Premium side-by-side layout: image left 40%, text right 60% */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-start">
          {/* ── LEFT: Owner image ── */}
          <div ref={imageRef} className="relative">
            <div
              className="relative overflow-hidden transition-smooth"
              style={{
                borderRadius: "8px",
                border: "1px solid rgba(255,26,26,0.35)",
                boxShadow:
                  "0 0 24px 4px rgba(255,26,26,0.18), 0 0 60px 12px rgba(139,0,0,0.12)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 0 32px 8px rgba(255,26,26,0.32), 0 0 80px 20px rgba(139,0,0,0.18)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(255,26,26,0.7)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 0 24px 4px rgba(255,26,26,0.18), 0 0 60px 12px rgba(139,0,0,0.12)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(255,26,26,0.35)";
              }}
            >
              {/* Owner photo */}
              <img
                src="/assets/images/owner.png"
                alt="Mano Venkatesh Rajaselvan — Team Owner"
                className="w-full object-cover object-top transition-smooth hover:scale-105"
                style={{ height: "clamp(440px, 62vw, 680px)" }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                  const sibling = (e.currentTarget as HTMLImageElement)
                    .nextElementSibling as HTMLElement | null;
                  if (sibling) sibling.style.display = "flex";
                }}
              />
              {/* Fallback placeholder */}
              <div
                className="w-full items-center justify-center"
                style={{
                  display: "none",
                  height: "clamp(440px, 62vw, 680px)",
                  background: "rgba(255,26,26,0.06)",
                }}
              >
                <span
                  className="font-mono text-xs tracking-widest uppercase"
                  style={{ color: "#ff1a1a" }}
                >
                  Mano Venkatesh
                </span>
              </div>

              {/* Premium bottom gradient overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(13,9,9,0.92) 0%, rgba(13,9,9,0.45) 35%, transparent 65%)",
                }}
                aria-hidden="true"
              />

              {/* Name overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-display font-black text-sm uppercase tracking-wider text-foreground">
                  Mano Venkatesh Rajaselvan
                </p>
                <p
                  className="font-mono text-xs tracking-[0.35em] uppercase mt-0.5"
                  style={{ color: "#ff1a1a" }}
                >
                  Founder, IVB
                </p>
              </div>
            </div>

            {/* IVB badge below image */}
            <a
              href="https://www.instagram.com/build.with.ivb?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-sm transition-smooth"
              style={{
                border: "1px solid rgba(192,192,192,0.15)",
                background: "rgba(192,192,192,0.05)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                  "rgba(192,192,192,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                  "rgba(192,192,192,0.15)";
              }}
            >
              <SiInstagram size={12} style={{ color: "#c0c0c0" }} />
              <span className="font-mono text-xs tracking-widest uppercase text-silver opacity-60">
                IVB Platform
              </span>
            </a>
          </div>

          {/* ── RIGHT: Text content ── */}
          <div>
            <div ref={headingRef}>
              {/* Label */}
              <p
                className="font-mono text-xs tracking-[0.5em] uppercase mb-4"
                style={{ color: "#ff1a1a" }}
              >
                Team Owner
              </p>

              {/* Name — heading-display weight 800 */}
              <h2
                className="font-display heading-display uppercase tracking-tight text-foreground leading-none mb-1"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
              >
                Mano Venkatesh
              </h2>
              <h2
                className="font-display heading-display uppercase tracking-tight leading-none mb-2"
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
                  color: "#c0c0c0",
                }}
              >
                Rajaselvan
              </h2>

              {/* Founder role */}
              <p
                className="font-mono text-xs tracking-[0.4em] uppercase mb-6"
                style={{ color: "rgba(192,192,192,0.6)" }}
              >
                Founder, IVB
              </p>

              {/* Instagram badge */}
              <a
                href="https://www.instagram.com/the.manovenkatesh/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mb-10 transition-smooth"
                data-ocid="owner-instagram-badge"
              >
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-sm transition-smooth"
                  style={{
                    borderColor: "rgba(255,26,26,0.3)",
                    border: "1px solid rgba(255,26,26,0.3)",
                    background: "rgba(255,26,26,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "rgba(255,26,26,0.7)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 0 10px 2px rgba(255,26,26,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "rgba(255,26,26,0.3)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "none";
                  }}
                >
                  <SiInstagram size={14} style={{ color: "#ff1a1a" }} />
                  <span
                    className="font-mono text-xs tracking-widest uppercase"
                    style={{ color: "#ff1a1a" }}
                  >
                    @the.manovenkatesh
                  </span>
                </div>
                <div
                  className="px-3 py-2 rounded-sm"
                  style={{
                    background: "rgba(255,26,26,0.12)",
                    border: "1px solid rgba(255,26,26,0.25)",
                  }}
                >
                  <span
                    className="font-display font-bold text-xs tracking-wider uppercase"
                    style={{ color: "#ff1a1a" }}
                  >
                    244K+
                  </span>
                </div>
              </a>
            </div>

            {/* Bio paragraphs */}
            <div ref={bioRef} className="space-y-4 mb-10">
              <p className="font-body text-base leading-relaxed text-silver opacity-80">
                An entrepreneur and educator, Mano is the co-founder of IVB, an
                institute focused on building real-world entrepreneurs and
                startup ecosystems.
              </p>
              <p className="font-body text-base leading-relaxed text-silver opacity-80">
                With a background in business, marketing, and content creation,
                he has worked across FMCG and ed-tech industries while building
                a strong presence educating young audiences on finance and
                entrepreneurship.
              </p>
            </div>

            {/* Quote block — isolated, premium treatment */}
            <blockquote
              ref={quoteRef}
              className="relative pl-6 py-5 pr-6 rounded-sm"
              style={{
                borderLeft: "4px solid #ff1a1a",
                background: "rgba(255,26,26,0.05)",
                border: "1px solid rgba(255,26,26,0.15)",
                borderLeftWidth: "4px",
                borderLeftColor: "#ff1a1a",
              }}
            >
              <p
                className="font-display font-bold italic leading-snug text-silver"
                style={{
                  fontSize: "clamp(1rem, 2.2vw, 1.35rem)",
                  color: "rgba(192,192,192,0.9)",
                }}
              >
                "We're not building a team.
                <br />
                <span
                  style={{
                    color: "#ff1a1a",
                    textShadow: "0 0 18px rgba(255,26,26,0.4)",
                  }}
                >
                  We're building dominance."
                </span>
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
