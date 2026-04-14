import type { RevealDirection } from "@/types";
import { useEffect, useRef } from "react";

interface UseScrollRevealOptions {
  threshold?: number;
  delay?: number;
  direction?: RevealDirection;
}

export function useScrollReveal<T extends HTMLElement>(
  options: UseScrollRevealOptions = {},
) {
  const { threshold = 0.1, delay = 0, direction = "up" } = options;
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const hiddenClass = getHiddenClass(direction);
    const visibleClass = getVisibleClass(direction);

    el.classList.add(hiddenClass);
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove(hiddenClass);
          el.classList.add(visibleClass);
          observer.unobserve(el);
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, delay, direction]);

  return ref;
}

function getHiddenClass(direction: RevealDirection): string {
  switch (direction) {
    case "left":
      return "reveal-hidden-left";
    case "right":
      return "reveal-hidden-right";
    case "scale":
      return "reveal-hidden-scale";
    case "fade":
      return "reveal-hidden-fade";
    default:
      return "reveal-hidden";
  }
}

function getVisibleClass(direction: RevealDirection): string {
  switch (direction) {
    case "left":
      return "reveal-visible-left";
    case "right":
      return "reveal-visible-right";
    case "scale":
      return "reveal-visible-scale";
    case "fade":
      return "reveal-visible-fade";
    default:
      return "reveal-visible";
  }
}
