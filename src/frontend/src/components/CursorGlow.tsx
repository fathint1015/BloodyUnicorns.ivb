import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTORS =
  'a, button, [role="button"], [tabindex]:not([tabindex="-1"]), .card-interactive';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  // Detect hover over interactive elements to swell the glow
  useEffect(() => {
    // No-op on touch-only devices
    const mq = window.matchMedia("(hover: hover)");
    if (!mq.matches) return;

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(INTERACTIVE_SELECTORS)) {
        setIsHoveringInteractive(true);
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.relatedTarget as Element | null;
      if (!target?.closest(INTERACTIVE_SELECTORS)) {
        setIsHoveringInteractive(false);
      }
    };

    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });

    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let raf: number;
    let x = -100;
    let y = -100;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };

    const render = () => {
      if (el) {
        el.style.transform = `translate(${x - 20}px, ${y - 20}px)`;
      }
      raf = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Glow size swells from 80px (normal) to 120px (interactive hover)
  const glowSize = isHoveringInteractive ? 120 : 80;
  const halfSize = glowSize / 2;

  return (
    <>
      {/* Glow halo */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full"
        style={{
          width: `${glowSize}px`,
          height: `${glowSize}px`,
          marginLeft: `-${halfSize - 20}px`,
          marginTop: `-${halfSize - 20}px`,
          background:
            "radial-gradient(circle, rgba(255,26,26,0.35) 0%, rgba(255,26,26,0.08) 50%, transparent 70%)",
          filter: "blur(2px)",
          willChange: "transform",
          transition: "width 0.25s ease, height 0.25s ease, margin 0.25s ease",
        }}
        aria-hidden="true"
      />
      {/* Dot cursor */}
      <div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ willChange: "transform" }}
        id="cursor-dot"
        aria-hidden="true"
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            backgroundColor: "#ff1a1a",
            position: "absolute",
            top: "-3px",
            left: "-3px",
            boxShadow: "0 0 6px 2px rgba(255,26,26,0.8)",
          }}
        />
      </div>

      <style>{`
        @media (hover: hover) {
          * { cursor: none !important; }
        }
        #cursor-dot {
          transform: translate(-100px, -100px);
        }
      `}</style>

      <CursorDotSync />
    </>
  );
}

function CursorDotSync() {
  useEffect(() => {
    const dot = document.getElementById("cursor-dot");
    if (!dot) return;

    let raf: number;
    let x = -100;
    let y = -100;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };

    const render = () => {
      if (dot) {
        dot.style.transform = `translate(${x}px, ${y}px)`;
      }
      raf = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
