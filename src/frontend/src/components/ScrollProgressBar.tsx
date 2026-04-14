import { useEffect, useRef } from "react";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (bar) {
        bar.style.width = `${progress}%`;

        // Increase glow intensity as we approach 100%
        if (progress >= 98) {
          bar.style.boxShadow =
            "0 0 14px 4px rgba(255,102,102,0.9), 0 0 28px 8px rgba(255,26,26,0.5)";
        } else {
          bar.style.boxShadow =
            "0 0 8px 2px rgba(255,26,26,0.7), 0 0 16px 4px rgba(139,0,0,0.4)";
        }
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9990] bg-transparent"
      style={{ height: "3px" }}
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full transition-none"
        style={{
          background:
            "linear-gradient(90deg, #8b0000 0%, #ff1a1a 60%, #ff6666 100%)",
          boxShadow:
            "0 0 8px 2px rgba(255,26,26,0.7), 0 0 16px 4px rgba(139,0,0,0.4)",
          width: "0%",
        }}
      />
    </div>
  );
}
