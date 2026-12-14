import { useEffect, useRef } from "react";

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
/** Linear 0..1 position of `progress` between two points. */
export const span = (progress: number, from: number, to: number) => clamp01((progress - from) / (to - from));
export const smooth = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

export type ProgressHandler = (progress: number, reduced: boolean) => void;

/**
 * Tracks how far a tall section has scrolled past its pinned stage (0..1).
 * One passive scroll listener, one resize listener and one reduced motion listener,
 * all funnelled through a single animation frame. Pass a stable (useCallback) handler.
 */
export function useSectionProgress<T extends HTMLElement = HTMLElement>(onProgress: ProgressHandler) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const reduced = reducedMotion.matches;
      const rect = element.getBoundingClientRect();
      const progress = reduced ? 1 : clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
      onProgress(progress, reduced);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, [onProgress]);

  return ref;
}
