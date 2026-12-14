import { useEffect, useRef } from "react";
import styles from "./Playground.module.css";

const SECTIONS = [
  {
    name: "THE BUILD",
    steps: [
      { label: "LEARN", headline: "Start with learning" },
      { label: "PLAN", headline: "Add the plan" },
      { label: "BUILD", headline: "Build it" },
      { label: "PROTECT", headline: "Protect what you built" },
    ],
  },
  {
    name: "THE REVIEWS SYSTEM",
    steps: [
      { label: "AUDIT", headline: "First we look" },
      { label: "SETUP", headline: "Then we set it up" },
      { label: "REVIEWS ROLL IN", headline: "Reviews start coming in" },
      { label: "YOU REPLY IN MINUTES", headline: "You answer in minutes, not days" },
    ],
  },
  {
    name: "THE MISSED CALL",
    steps: [
      { label: "THE CALL COMES IN", headline: "A customer calls" },
      { label: "NOBODY ANSWERS", headline: "The phone rings out" },
      { label: "THE JOB GOES TO THE NEXT GUY", headline: "They call someone else" },
      { label: "THE MONEY IS GONE", headline: "That job is gone for good" },
    ],
  },
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

function ScrollStack({ name, steps }: typeof SECTIONS[number]) {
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
      steps.forEach((_, index) => {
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
  }, [steps]);

  return (
    <>
      <div className="home-shell">
        <h2 className={`${styles.divider} font-sans`}>{name}</h2>
      </div>
      <section ref={section} aria-label={name} className={styles.section}>
        <div className={styles.stage} data-testid={`stage-${name}`}>
          <div className="home-shell">
            <h3 className={`${styles.headline} font-display`}>
              {steps.map(({ headline }, index) => (
                <span key={headline} ref={(node) => { headlines.current[index] = node; }} aria-hidden={index !== 0} style={{ opacity: index === 0 ? 1 : 0 }}>{headline}</span>
              ))}
            </h3>
            <div className={styles.stack}>
              {steps.map(({ label }, index) => (
                <div key={label} ref={(node) => { panels.current[index] = node; }} data-testid={`panel-${name}-${index + 1}`} className={`${styles.panel} ${styles[`layer${index + 1}`]}`} style={{ top: `${index * 25}%`, zIndex: index + 1, opacity: 0 }}>
                  <span className={`${styles.number} font-mono`}>0{index + 1}</span>
                  <span className="font-display">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function Playground() {
  return (
    <div className="hero-warm">
      <div className="home-shell py-12 text-center">
        <h1 className="font-display text-4xl md:text-6xl">The Playground</h1>
        <p className="mt-4 font-sans text-lg">New ideas get tried here first.</p>
      </div>
      {SECTIONS.map((section) => <ScrollStack key={section.name} {...section} />)}
      <p className="home-shell py-12 text-center font-sans text-lg">Winners graduate to the real pages.</p>
    </div>
  );
}