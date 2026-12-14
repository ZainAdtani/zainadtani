import { forwardRef, useImperativeHandle, useRef } from "react";
import styles from "@/pages/Playground.module.css";
import { smooth, span } from "./useSectionProgress";

export type Step = { label: string; headline: string };
export type StepHeadlinesHandle = { set: (progress: number, reduced: boolean) => void };

/** Half width of the handover around a beat boundary, in section progress. */
const HALF = 0.03;
const FADE = HALF * 0.75;

/**
 * One headline at a time. Around each boundary the outgoing line is fully gone
 * before the incoming line starts, so two lines are never visible together.
 */
function opacityAt(index: number, bounds: number[], progress: number) {
  const enter = index === 0 ? 1 : smooth(span(progress, bounds[index] + HALF - FADE, bounds[index] + HALF));
  const exit = index === bounds.length - 1 ? 0 : smooth(span(progress, bounds[index + 1] - HALF, bounds[index + 1] - HALF + FADE));
  return Math.min(enter, 1 - exit);
}

type Props = { steps: Step[]; bounds: number[] };

const StepHeadlines = forwardRef<StepHeadlinesHandle, Props>(({ steps, bounds }, ref) => {
  const eyebrows = useRef<(HTMLSpanElement | null)[]>([]);
  const headlines = useRef<(HTMLSpanElement | null)[]>([]);
  const last = useRef<number[]>([]);

  useImperativeHandle(ref, () => ({
    set(progress, reduced) {
      steps.forEach((_, index) => {
        const opacity = reduced ? Number(index === steps.length - 1) : opacityAt(index, bounds, progress);
        if (last.current[index] === opacity) return;
        last.current[index] = opacity;
        const hidden = opacity <= 0.01;
        [eyebrows.current[index], headlines.current[index]].forEach((node) => {
          if (!node) return;
          node.style.opacity = String(opacity);
          node.style.visibility = hidden ? "hidden" : "visible";
        });
        headlines.current[index]?.setAttribute("aria-hidden", String(hidden));
      });
    },
  }), [steps, bounds]);

  return (
    <div className={styles.heading}>
      <p className={`${styles.eyebrow} font-mono`} aria-hidden="true">
        {steps.map(({ label }, index) => (
          <span key={label} ref={(node) => { eyebrows.current[index] = node; }} style={index === 0 ? undefined : { opacity: 0, visibility: "hidden" }}>
            0{index + 1} {label}
          </span>
        ))}
      </p>
      <h3 className={`${styles.headline} font-display`}>
        {steps.map(({ headline }, index) => (
          <span key={headline} ref={(node) => { headlines.current[index] = node; }} aria-hidden={index !== 0} style={index === 0 ? undefined : { opacity: 0, visibility: "hidden" }}>
            {headline}
          </span>
        ))}
      </h3>
    </div>
  );
});
StepHeadlines.displayName = "StepHeadlines";

/** Plain list of every beat. Only shown when the visitor prefers reduced motion. */
export function StepCaptions({ steps }: { steps: Step[] }) {
  return (
    <ol className={`${styles.captions} font-sans`}>
      {steps.map(({ label, headline }) => (
        <li key={label}><strong>{label}</strong> {headline}</li>
      ))}
    </ol>
  );
}

export default StepHeadlines;
