import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import beforeItRainsIcon from "@/assets/before-it-rains.jpg.asset.json";
import styles from "@/pages/Playground.module.css";
import StepHeadlines, { StepCaptions, type StepHeadlinesHandle } from "./StepHeadlines";
import { useSectionProgress } from "./useSectionProgress";

const NAME = "THE BUILD";
const STEPS = [
  { label: "LEARN", headline: "Start with learning" },
  { label: "PLAN", headline: "Add the plan" },
  { label: "BUILD", headline: "Build it" },
  { label: "PROTECT", headline: "Protect what you built" },
];
const ICONS = [
  { src: "/images/apps/novalearn.jpg", alt: "NovaLearn app icon, quick science lessons" },
  { src: "/images/apps/pathfolk.jpg", alt: "PathFolk app icon, connects people with licensed financial professionals" },
  { src: "/z-tiles/icon.png", alt: "Z Tiles app icon, the Mac app Zain built" },
  { src: beforeItRainsIcon.url, alt: "Before It Rains app icon, get ready while the sky is clear" },
];

/** Where each stop sits along the road, as a share of its length. */
const STOPS = [0.08, 0.36, 0.64, 0.92];
/** Road already drawn when the stage pins, so stop one is lit from the start. */
const START = 0.1;
/** Section progress at which the road is fully drawn. */
const DONE_AT = 0.88;
/** Each headline changes as the road reaches its stop. */
const BOUNDS = STOPS.map((stop, index) => (index === 0 ? 0 : ((stop - START) / (1 - START)) * DONE_AT));

const SHAPES = {
  mobile: { width: 360, height: 520, d: "M 62 56 C 200 30, 322 76, 298 168 S 56 214, 68 314 S 184 476, 300 462" },
  desktop: { width: 900, height: 420, d: "M 56 300 C 186 300, 226 96, 344 104 S 484 318, 604 300 S 762 88, 846 108" },
};
const DESKTOP = "(min-width: 768px)";

export default function BuildRoad() {
  const maskId = `road${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [desktop, setDesktop] = useState(() => window.matchMedia(DESKTOP).matches);
  const shape = desktop ? SHAPES.desktop : SHAPES.mobile;

  const road = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  const stops = useRef<(HTMLLIElement | null)[]>([]);
  const headlines = useRef<StepHeadlinesHandle>(null);
  const length = useRef(0);
  const lit = useRef<boolean[]>([]);
  const last = useRef({ progress: 0, reduced: false });

  const apply = useCallback((progress: number, reduced: boolean) => {
    last.current = { progress, reduced };
    const drawn = reduced ? 1 : Math.min(1, START + ((1 - START) * progress) / DONE_AT);
    const offset = String(1 - drawn);
    if (road.current) road.current.style.strokeDashoffset = offset;
    if (reveal.current) reveal.current.style.strokeDashoffset = offset;
    if (road.current && marker.current && length.current) {
      const point = road.current.getPointAtLength(drawn * length.current);
      marker.current.setAttribute("transform", `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`);
    }
    STOPS.forEach((stop, index) => {
      const on = drawn >= stop - 0.004;
      if (lit.current[index] === on) return;
      lit.current[index] = on;
      stops.current[index]?.classList.toggle(styles.lit, on);
    });
    headlines.current?.set(progress, reduced);
  }, []);

  const section = useSectionProgress<HTMLElement>(apply);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const sync = () => setDesktop(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Pin each stop to its point on the road, on mount, when the shape changes and on resize.
  useLayoutEffect(() => {
    const place = () => {
      const path = road.current;
      if (!path) return;
      length.current = path.getTotalLength();
      STOPS.forEach((stop, index) => {
        const node = stops.current[index];
        if (!node) return;
        const point = path.getPointAtLength(stop * length.current);
        node.style.left = `${(point.x / shape.width) * 100}%`;
        node.style.top = `${(point.y / shape.height) * 100}%`;
      });
      apply(last.current.progress, last.current.reduced);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [shape, apply]);

  return (
    <section ref={section} aria-label={NAME} className={styles.section}>
      <div className={styles.stage} data-testid={`stage-${NAME}`}>
        <div className={`home-shell ${styles.inner}`}>
          <StepHeadlines ref={headlines} steps={STEPS} bounds={BOUNDS} />
          <div className={styles.fit}>
            <div className={styles.roadBox}>
              <svg className={styles.roadSvg} viewBox={`0 0 ${shape.width} ${shape.height}`} aria-hidden="true" focusable="false">
                <defs>
                  <mask id={maskId} maskUnits="userSpaceOnUse" x={0} y={0} width={shape.width} height={shape.height}>
                    <path ref={reveal} d={shape.d} pathLength={1} className={styles.roadReveal} />
                  </mask>
                </defs>
                <path d={shape.d} className={styles.roadGhost} />
                <path ref={road} d={shape.d} pathLength={1} className={styles.roadLine} data-testid="road-line" />
                <path d={shape.d} className={styles.roadCenter} mask={`url(#${maskId})`} />
                <g ref={marker} className={styles.marker}>
                  <circle r={11} className={styles.markerBody} />
                  <circle r={3.5} className={styles.markerDot} />
                </g>
              </svg>
              <ol className={styles.stops}>
                {STEPS.map(({ label }, index) => (
                  <li key={label} ref={(node) => { stops.current[index] = node; }} className={styles.stop} data-testid={`stop-${label}`}>
                    <span className={styles.badge}>
                      <img src={ICONS[index].src} alt={ICONS[index].alt} width={56} height={56} loading="eager" decoding="async" />
                    </span>
                    <span className={`${styles.stopLabel} font-sans`}>{label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <StepCaptions steps={STEPS} />
        </div>
      </div>
    </section>
  );
}
