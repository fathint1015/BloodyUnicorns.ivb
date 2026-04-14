import { useScrollReveal } from "@/hooks/useScrollReveal";

const PLACEHOLDER_PRODUCTS = [
  { id: "p1", label: "Team Jersey", icon: "👕" },
  { id: "p2", label: "Training Gear", icon: "🎽" },
  { id: "p3", label: "Collectibles", icon: "🏆" },
  { id: "p4", label: "Accessories", icon: "🎒" },
];

function ProductPlaceholderCard({
  label,
  icon,
  index,
}: {
  label: string;
  icon: string;
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: index * 80,
  });

  return (
    <div
      ref={ref}
      className="relative group flex flex-col items-center justify-center gap-4 p-8 rounded-sm overflow-hidden"
      style={{
        border: "1px solid rgba(255,26,26,0.12)",
        background: "rgba(255,26,26,0.03)",
        minHeight: "220px",
      }}
      data-ocid={`product-placeholder-${index}`}
    >
      {/* Blurred content overlay */}
      <div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3"
        style={{
          backdropFilter: "blur(6px)",
          background: "rgba(10,10,10,0.55)",
        }}
      >
        {/* Lock icon */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center border"
          style={{
            borderColor: "rgba(255,26,26,0.3)",
            background: "rgba(255,26,26,0.08)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="#ff1a1a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <span
          className="font-mono text-[10px] tracking-[0.4em] uppercase"
          style={{ color: "rgba(255,26,26,0.6)" }}
        >
          Coming Soon
        </span>
      </div>

      {/* Background item (blurred behind overlay) */}
      <span className="text-5xl opacity-30 select-none">{icon}</span>
      <span className="font-display font-black text-sm uppercase tracking-widest text-foreground opacity-20 select-none">
        {label}
      </span>
    </div>
  );
}

export function ProductsSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>({ direction: "up" });
  const subRef = useScrollReveal<HTMLParagraphElement>({
    direction: "up",
    delay: 80,
  });
  const labelRef = useScrollReveal<HTMLDivElement>({ direction: "fade" });
  const ctaRef = useScrollReveal<HTMLDivElement>({
    direction: "up",
    delay: 200,
  });

  return (
    <section
      id="products"
      className="relative section-padding px-6 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 60%, rgba(139,0,0,0.07) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section divider */}
        <div
          ref={labelRef}
          className="h-px w-full bg-border opacity-40 mb-14"
        />

        {/* Section label */}
        <p className="font-mono text-xs tracking-[0.4em] uppercase text-primary mb-5">
          Merch & Gear
        </p>

        <h2
          ref={headingRef}
          className="font-display font-black uppercase tracking-tight text-foreground mb-4 heading-section"
          style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: 1 }}
        >
          Products
        </h2>

        {/* COMING SOON hero label */}
        <div className="flex items-center gap-4 mb-6">
          <div
            className="h-px w-12"
            style={{ background: "rgba(255,26,26,0.4)" }}
          />
          <span
            className="font-mono text-xs tracking-[0.55em] uppercase font-bold"
            style={{
              color: "#ff1a1a",
              textShadow: "0 0 14px rgba(255,26,26,0.5)",
            }}
          >
            Coming Soon
          </span>
          <div
            className="h-px flex-1 max-w-[80px]"
            style={{ background: "rgba(255,26,26,0.4)" }}
          />
        </div>

        <p
          ref={subRef}
          className="font-body text-base mb-14 max-w-xl"
          style={{ color: "rgba(192,192,192,0.65)" }}
        >
          Exclusive Bloody Unicorns merchandise, gear, and collectibles —
          dropping soon. Built for the ones who&nbsp;Fear The Myth.
        </p>

        {/* Placeholder product grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {PLACEHOLDER_PRODUCTS.map((p, i) => (
            <ProductPlaceholderCard
              key={p.id}
              label={p.label}
              icon={p.icon}
              index={i}
            />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-between gap-5 p-6 rounded-sm"
          style={{
            border: "1px solid rgba(255,26,26,0.12)",
            background: "rgba(255,26,26,0.03)",
          }}
        >
          <div>
            <p className="font-display font-black text-sm uppercase tracking-widest text-foreground mb-1">
              Be the first to know.
            </p>
            <p
              className="font-mono text-xs tracking-wider"
              style={{ color: "rgba(192,192,192,0.5)" }}
            >
              Stay tuned on our socials for the drop.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <a
              href="https://www.instagram.com/bloodyunicorns_ivb?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 border border-primary/40 text-primary font-mono text-xs tracking-widest uppercase rounded-sm transition-all duration-200 hover:border-primary hover:shadow-[0_0_12px_2px_rgba(255,26,26,0.3)]"
              data-ocid="products-instagram-cta"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 fill-current"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              Follow @bloodyunicorns_ivb
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
