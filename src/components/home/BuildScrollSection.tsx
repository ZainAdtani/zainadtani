import { useEffect, useRef } from "react";
import styles from "./BuildScrollSection.module.css";

const STEPS = [
  { label: "LEARN", headline: "Start with learning" },
  { label: "PLAN", headline: "Add the plan" },
  { label: "BUILD", headline: "Build it" },
  { label: "PROTECT", headline: "Protect what you built" },
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

export function BuildScrollSection() {
  const section = useRef<HTMLElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const headlines = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const progress = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
      STEPS.forEach((_, index) => {
        const landing = reducedMotion.matches ? 1 : smooth(clamp((progress - index * 0.25) / 0.19));
        const panel = panels.current[index];
        if (panel) {
          const side = index % 2 === 0 ? -1 : 1;
          panel.style.transform = `translate3d(${side * (1 - landing) * 110}%, ${(1 - landing) * 24}px, 0) rotate(${side * (1 - landing) * 8}deg)`;
          panel.style.opacity = String(landing);
        }
        const headline = headlines.current[index];
        if (headline) {
          const enter = index === 0 ? 1 : smooth(clamp((progress - index * 0.25) / 0.06));
          const exit = index === 3 ? 0 : smooth(clamp((progress - (index + 1) * 0.25) / 0.06));
          const opacity = reducedMotion.matches ? Number(index === 3) : enter * (1 - exit);
          headline.style.opacity = String(opacity);
          headline.setAttribute("aria-hidden", String(opacity < 0.5));
        }
      });
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section ref={section} aria-label="Learn, plan, build, protect" className={styles.section}>
      <div className={styles.stage}>
        <div className="home-shell">
          <h2 className={`${styles.headline} font-display`}>
            {STEPS.map(({ headline }, index) => (
              <span key={headline} ref={(node) => { headlines.current[index] = node; }} aria-hidden={index !== 0} style={{ opacity: index === 0 ? 1 : 0 }}>
                {headline}
              </span>
            ))}
          </h2>
          <div className={styles.stack}>
            {STEPS.map(({ label }, index) => (
              <div key={label} ref={(node) => { panels.current[index] = node; }} className={`${styles.panel} ${styles[label.toLowerCase()]}`} style={{ top: `${index * 25}%`, zIndex: index + 1, opacity: 0 }}>
                <span className={`${styles.number} font-mono`} aria-hidden="true">0{index + 1}</span>
                <span className="font-display">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}