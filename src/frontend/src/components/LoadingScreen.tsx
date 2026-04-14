import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"logo" | "exit">("logo");

  useEffect(() => {
    // Logo phase: 1.4s (reduced from 1.8s)
    const logoTimer = setTimeout(() => setPhase("exit"), 1400);
    // Exit phase: 0.6s after logo phase ends → total ~2.0s
    const exitTimer = setTimeout(onComplete, 2000);
    return () => {
      clearTimeout(logoTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" ? (
        <motion.div
          key="loading"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: "#0a0a0a" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Background pulse halo */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <div
              className="w-64 h-64 rounded-full opacity-10 animate-glow-pulse"
              style={{
                background:
                  "radial-gradient(circle, #ff1a1a 0%, transparent 70%)",
              }}
            />
          </motion.div>

          {/* Logo + wordmark */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/assets/images/logo.jpeg"
              alt="Bloody Unicorns"
              className="w-24 h-24 object-contain rounded-full glow-red"
            />
            <motion.div
              className="flex flex-col items-center gap-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.55 }}
            >
              <span className="font-display text-2xl font-bold tracking-[0.3em] uppercase text-foreground">
                Bloody Unicorns
              </span>
              <span className="font-mono text-xs tracking-[0.4em] uppercase text-primary">
                #FEAR THE MYTH
              </span>
            </motion.div>
          </motion.div>

          {/* Loading bar — fills over logo phase, red flash at completion */}
          <motion.div
            className="absolute bottom-0 left-0 h-[3px]"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{
              scaleX: 1,
              boxShadow: [
                "0 0 6px 2px rgba(255,26,26,0.5)",
                "0 0 6px 2px rgba(255,26,26,0.5)",
                "0 0 20px 8px rgba(255,80,80,1)",
                "0 0 6px 2px rgba(255,26,26,0.5)",
              ],
            }}
            transition={{
              scaleX: { duration: 1.2, ease: "easeInOut" },
              boxShadow: {
                duration: 0.4,
                delay: 1.2,
                times: [0, 0.4, 0.7, 1],
              },
            }}
            style={{
              width: "100%",
              background:
                "linear-gradient(90deg, #8b0000 0%, #ff1a1a 60%, #ff6666 100%)",
              boxShadow: "0 0 6px 2px rgba(255,26,26,0.5)",
            }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
