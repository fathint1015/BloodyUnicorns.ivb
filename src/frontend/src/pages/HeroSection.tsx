import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

// Smoke wisp layer config
const SMOKE_LAYERS = [
  {
    id: 0,
    width: 420,
    height: 200,
    top: "-30%",
    left: "-10%",
    background:
      "radial-gradient(ellipse, rgba(40,10,10,0.75) 0%, rgba(20,20,20,0.5) 40%, transparent 70%)",
    blur: "blur-xl",
    animX: [0, 22, -10, 0],
    animY: [0, -12, 8, 0],
    animO: [0.45, 0.65, 0.35, 0.45],
    duration: 11,
  },
  {
    id: 1,
    width: 380,
    height: 180,
    top: "10%",
    left: "30%",
    background:
      "radial-gradient(ellipse, rgba(25,5,5,0.7) 0%, rgba(30,30,30,0.45) 45%, transparent 70%)",
    blur: "blur-2xl",
    animX: [-18, 10, 20, -18],
    animY: [6, -8, 2, 6],
    animO: [0.35, 0.55, 0.4, 0.35],
    duration: 13,
  },
  {
    id: 2,
    width: 320,
    height: 160,
    top: "-20%",
    right: "-5%",
    left: "auto",
    background:
      "radial-gradient(ellipse, rgba(60,10,10,0.6) 0%, rgba(15,15,15,0.4) 50%, transparent 70%)",
    blur: "blur-xl",
    animX: [10, -20, 5, 10],
    animY: [-5, 12, -8, -5],
    animO: [0.4, 0.6, 0.3, 0.4],
    duration: 9,
  },
  {
    id: 3,
    width: 480,
    height: 220,
    top: "25%",
    right: "5%",
    left: "auto",
    background:
      "radial-gradient(ellipse, rgba(30,5,5,0.65) 0%, rgba(25,25,25,0.4) 40%, transparent 70%)",
    blur: "blur-2xl",
    animX: [0, -15, 18, 0],
    animY: [0, 10, -6, 0],
    animO: [0.3, 0.5, 0.35, 0.3],
    duration: 14,
  },
  {
    id: 4,
    width: 360,
    height: 140,
    top: "55%",
    left: "15%",
    background:
      "radial-gradient(ellipse, rgba(50,8,8,0.55) 0%, rgba(20,20,20,0.35) 45%, transparent 70%)",
    blur: "blur-xl",
    animX: [-10, 20, -5, -10],
    animY: [5, -10, 14, 5],
    animO: [0.35, 0.55, 0.25, 0.35],
    duration: 10,
  },
];

export function HeroSection() {
  const [exploreHovered, setExploreHovered] = useState(false);
  const [watchHovered, setWatchHovered] = useState(false);
  const [logoImgError, setLogoImgError] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-14"
      style={{ background: "#0a0a0a" }}
    >
      {/* Hero background image — slow Ken Burns zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.jpg"
          alt=""
          className="w-full h-full object-cover hero-bg-zoom"
          style={{ opacity: 0.35 }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.1) 45%, rgba(10,10,10,0.95) 100%)",
          }}
        />
      </div>

      {/* Ambient glow orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Left red orb */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 600,
            height: 600,
            top: "50%",
            left: "20%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(255,26,26,0.15) 0%, transparent 70%)",
            filter: "blur(120px)",
          }}
          animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.8, 1, 0.8] }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        {/* Right dark-red orb */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 400,
            height: 400,
            top: "50%",
            right: "15%",
            transform: "translateY(-50%)",
            background:
              "radial-gradient(circle, rgba(139,0,0,0.12) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
          animate={{ scale: [1.1, 0.9, 1.1], opacity: [1, 0.8, 1] }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto w-full">
        {/* Logo badge */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative">
            {!logoImgError ? (
              <img
                src="/assets/images/logo.jpeg"
                alt="Bloody Unicorns"
                className="w-16 h-16 rounded-full object-cover"
                style={{
                  boxShadow:
                    "0 0 0 1px rgba(255,26,26,0.4), 0 0 20px rgba(255,26,26,0.3)",
                }}
                onError={() => setLogoImgError(true)}
              />
            ) : (
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: "rgba(139,0,0,0.4)",
                  border: "1px solid rgba(255,26,26,0.4)",
                  color: "#ff1a1a",
                  boxShadow: "0 0 20px rgba(255,26,26,0.3)",
                }}
              >
                BU
              </div>
            )}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,26,26,0.1) 0%, transparent 70%)",
              }}
            />
          </div>
        </motion.div>

        {/* ── BLOODY UNICORNS heading — cinematic smoke effect ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Smoke wrapper — relative container for wisps */}
          <div className="relative inline-block">
            {/* Smoke wisp layers — absolutely behind text */}
            {SMOKE_LAYERS.map((layer) => (
              <motion.div
                key={layer.id}
                className={`absolute pointer-events-none ${layer.blur}`}
                style={{
                  width: layer.width,
                  height: layer.height,
                  top: layer.top,
                  left:
                    "left" in layer && layer.left !== "auto"
                      ? layer.left
                      : undefined,
                  right: "right" in layer ? layer.right : undefined,
                  background: layer.background,
                  zIndex: 0,
                  willChange: "transform, opacity",
                }}
                animate={{
                  x: layer.animX,
                  y: layer.animY,
                  opacity: layer.animO,
                }}
                transition={{
                  duration: layer.duration,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Slow pulse/zoom on heading */}
            <motion.h1
              className="relative z-10 uppercase leading-none text-white"
              style={{
                fontFamily: "Bricolage Grotesque",
                fontWeight: 900,
                fontSize: "clamp(3.5rem, 10vw, 8rem)",
                letterSpacing: "-0.03em",
                lineHeight: 0.95,
                textShadow:
                  "0 0 40px rgba(255,26,26,0.6), 0 0 80px rgba(255,26,26,0.3), 0 0 120px rgba(255,26,26,0.15)",
              }}
              animate={{ scale: [1.0, 1.02, 1.0] }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              BLOODY UNICORNS
            </motion.h1>
          </div>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            color: "#c0c0c0",
            fontSize: "1.25rem",
            fontWeight: 400,
            marginTop: "1.25rem",
            marginBottom: "0.75rem",
          }}
        >
          We don't compete. We dominate.
        </motion.p>

        {/* Tagline */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className="font-mono text-sm uppercase"
            style={{
              color: "#ff1a1a",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textShadow: "0 0 16px rgba(255,26,26,0.7)",
            }}
          >
            #FEAR THE MYTH
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Primary: Explore Squad */}
          <button
            type="button"
            onClick={() => scrollTo("squad")}
            onMouseEnter={() => setExploreHovered(true)}
            onMouseLeave={() => setExploreHovered(false)}
            className="font-display font-bold text-base tracking-wide uppercase rounded-sm text-white"
            style={{
              background: "#ff1a1a",
              padding: "1rem 2rem",
              transform: exploreHovered ? "scale(1.06)" : "scale(1)",
              boxShadow: exploreHovered
                ? "0 0 20px rgba(255,26,26,0.6), 0 0 40px rgba(255,26,26,0.3)"
                : "0 0 0 rgba(255,26,26,0)",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
            data-ocid="hero-explore-squad"
          >
            Explore Squad
          </button>

          {/* Secondary: Watch Highlights */}
          <button
            type="button"
            onClick={() => scrollTo("highlights")}
            onMouseEnter={() => setWatchHovered(true)}
            onMouseLeave={() => setWatchHovered(false)}
            className="font-display font-bold text-base tracking-wide uppercase rounded-sm"
            style={{
              background: watchHovered ? "rgba(255,26,26,0.2)" : "transparent",
              border: "1px solid #ff1a1a",
              color: "#ff1a1a",
              padding: "1rem 2rem",
              boxShadow: watchHovered ? "0 0 20px rgba(255,26,26,0.4)" : "none",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
            data-ocid="hero-watch-highlights"
          >
            Watch Highlights
          </button>
        </motion.div>
      </div>

      {/* Scroll-down indicator */}
      <motion.button
        type="button"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo("who-we-are")}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Scroll down"
        data-ocid="hero-scroll-down"
      >
        <span className="font-mono text-[10px] tracking-[0.5em] uppercase text-silver opacity-50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={18} style={{ color: "#ff1a1a", opacity: 0.7 }} />
        </motion.div>
      </motion.button>
    </section>
  );
}
