import { useEffect, useState, type ReactNode } from "react";

/** Rounded box as a path. Every shape uses the same commands, so one can melt into another. */
const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

const PHONE = box(130, 22, 60, 136, 13);
const BLOB = box(112, 46, 96, 112, 44);
const PAGE = box(95, 38, 130, 114, 10);

const DUR = "8s";
/** Shared beats: hold phone, melt, hold calendar, melt back. */
const BEATS = "0;0.2;0.31;0.42;0.8;0.9;1";
const EASE = "0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1";

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return still;
}

/**
 * Code-only loop for the Playground: a phone melts into a calendar page, a check
 * draws itself, then it melts back. Inline SVG, no media files and nothing remote.
 */
export default function MorphTest() {
  const still = useStill();
  const loop = (node: ReactNode) => (still ? null : node);
  const anim = { dur: DUR, repeatCount: "indefinite" as const };

  return (
    <svg
      viewBox="0 0 320 180"
      className="block h-full w-full"
      style={{ background: "#0A0F1A" }}
      role="img"
      aria-label="A phone melts into a calendar page and a gold check mark draws across it."
      data-testid="morph-test"
    >
      <defs>
        <filter id="morph-melt" filterUnits="userSpaceOnUse" x="70" y="6" width="180" height="168">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G">
            {loop(<animate attributeName="scale" values="0;0;20;0;0;20;0" keyTimes={BEATS} calcMode="spline" keySplines={EASE} {...anim} />)}
          </feDisplacementMap>
        </filter>
        <filter id="morph-liquid" filterUnits="userSpaceOnUse" x="130" y="28" width="60" height="124">
          <feTurbulence type="fractalNoise" baseFrequency="0.03 0.05" numOctaves="1" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G">
            {loop(<animate attributeName="scale" values="3;9;3" dur="1.6s" repeatCount="indefinite" />)}
          </feDisplacementMap>
        </filter>
        <clipPath id="morph-screen">
          <path d={box(137, 34, 46, 106, 5)} />
        </clipPath>
      </defs>

      <g filter={still ? undefined : "url(#morph-melt)"}>
        {/* The body: phone, then liquid, then calendar page. */}
        <path d={still ? PAGE : PHONE} fill={still ? "#FFFFFF" : "#0A0F1A"} stroke="#447BBE" strokeWidth="4" strokeLinejoin="round">
          {loop(<animate attributeName="d" values={[PHONE, PHONE, BLOB, PAGE, PAGE, BLOB, PHONE].join(";")} keyTimes={BEATS} calcMode="spline" keySplines={EASE} {...anim} />)}
          {loop(<animate attributeName="fill" values="#0A0F1A;#0A0F1A;#447BBE;#FFFFFF;#FFFFFF;#447BBE;#0A0F1A" keyTimes={BEATS} {...anim} />)}
        </path>

        {/* Phone details with the rippling screen. */}
        {loop(
          <g>
            <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.2;0.29;0.92;1" {...anim} />
            <g clipPath="url(#morph-screen)">
              <g filter="url(#morph-liquid)">
                <rect x="130" y="28" width="60" height="124" fill="#447BBE" />
                {[0, 0.8].map((begin) => (
                  <circle key={begin} cx="160" cy="87" r="2" fill="none" stroke="#E9E4A6" strokeWidth="2.5">
                    <animate attributeName="r" values="2;46" dur="1.6s" begin={`${begin}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.9;0" dur="1.6s" begin={`${begin}s`} repeatCount="indefinite" />
                  </circle>
                ))}
              </g>
            </g>
            <path d="M152 28H168" stroke="#447BBE" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M150 149H170" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </g>,
        )}

        {/* Calendar details. */}
        <g opacity={still ? 1 : 0}>
          {loop(<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.4;0.47;0.8;0.85;1" {...anim} />)}
          <path d="M95 48Q95 38 105 38H215Q225 38 225 48V62H95Z" fill="#DD5013" />
          <path d="M126 31V45M194 31V45" stroke="#E9E4A6" strokeWidth="5" strokeLinecap="round" />
          <path d="M95 92H225M95 122H225M127.5 62V152M160 62V152M192.5 62V152" stroke="#0A0F1A" strokeOpacity="0.14" strokeWidth="1.5" />
        </g>
      </g>

      {/* The gold check draws itself across the page. */}
      <path
        d="M122 108L150 135L204 80"
        fill="none"
        stroke="#D97706"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={still ? 0 : 1}
        opacity={still ? 1 : 0}
        data-testid="morph-check"
      >
        {loop(<animate attributeName="stroke-dashoffset" values="1;1;0;0;1;1" keyTimes="0;0.5;0.63;0.85;0.86;1" calcMode="spline" keySplines="0 0 1 1;0.4 0 0.2 1;0 0 1 1;0 0 1 1;0 0 1 1" {...anim} />)}
        {loop(<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.49;0.5;0.79;0.85;1" {...anim} />)}
      </path>
    </svg>
  );
}
