import { useCallback, useRef } from "react";
import { Phone, PhoneOff, User } from "lucide-react";
import styles from "@/pages/Playground.module.css";
import StepHeadlines, { StepCaptions, type StepHeadlinesHandle } from "./StepHeadlines";
import { smooth, span, useSectionProgress } from "./useSectionProgress";

const NAME = "THE MISSED CALL";
const STEPS = [
  { label: "THE CALL COMES IN", headline: "A customer calls" },
  { label: "NOBODY ANSWERS", headline: "The phone rings out" },
  { label: "THE JOB GOES TO THE NEXT GUY", headline: "They call someone else" },
  { label: "THE MONEY IS GONE", headline: "That job is gone for good" },
];
const BOUNDS = [0, 0.25, 0.5, 0.75];
const JOB = 4200;
const money = (value: number) => `$${value.toLocaleString("en-US")}`;

export default function MissedCallPhone() {
  const stage = useRef<HTMLDivElement>(null);
  const ringer = useRef<HTMLDivElement>(null);
  const rings = useRef<HTMLDivElement>(null);
  const callUi = useRef<HTMLDivElement>(null);
  const screenDim = useRef<HTMLDivElement>(null);
  const ended = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLDivElement>(null);
  const amount = useRef<HTMLSpanElement>(null);
  const lost = useRef<HTMLSpanElement>(null);
  const headlines = useRef<StepHeadlinesHandle>(null);
  const state = useRef({ ringing: false, rate: 0, value: -1, zero: false });

  const apply = useCallback((progress: number, reduced: boolean) => {
    const fade = (node: HTMLElement | null, opacity: number) => {
      if (!node) return;
      node.style.opacity = String(opacity);
      node.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
    };

    // Beat 1: full ring. Beat 2: it slows, weakens and stops.
    const strength = reduced ? 0 : 1 - smooth(span(progress, BOUNDS[1], 0.47));
    const ringing = strength > 0.02;
    const box = ringer.current;
    if (box) {
      box.style.setProperty("--amp", strength.toFixed(3));
      if (state.current.ringing !== ringing) {
        state.current.ringing = ringing;
        state.current.rate = 0;
        box.classList.toggle(styles.ringing, ringing);
      }
      const rate = Math.round((0.3 + 0.7 * strength) * 50) / 50;
      if (ringing && state.current.rate !== rate) {
        state.current.rate = rate;
        // Slowing the playback rate (not the duration) keeps the motion from jumping.
        box.getAnimations({ subtree: true }).forEach((animation) => { animation.playbackRate = rate; });
      }
    }
    if (rings.current) rings.current.style.opacity = String(strength);

    // Beat 3: the screen goes dark and the lead goes to someone else.
    fade(callUi.current, 1 - smooth(span(progress, 0.47, 0.52)));
    if (screenDim.current) screenDim.current.style.opacity = String(smooth(span(progress, 0.47, 0.55)) * 0.88);
    fade(ended.current, smooth(span(progress, 0.53, 0.58)));
    const arrive = smooth(span(progress, 0.6, 0.68));
    if (next.current) next.current.style.transform = `translate3d(0, ${((1 - arrive) * 44).toFixed(2)}px, 0)`;
    fade(next.current, arrive);

    // The money falls from beat 3 and hits zero at 90 percent.
    const fall = span(progress, BOUNDS[2], 0.9);
    const value = Math.round(JOB * (1 - fall));
    if (state.current.value !== value) {
      state.current.value = value;
      if (amount.current) {
        amount.current.textContent = money(value);
        amount.current.style.color = `color-mix(in srgb, #DD5013 ${Math.round(fall * 100)}%, #D97706)`;
      }
    }
    const zero = value === 0;
    if (state.current.zero !== zero) {
      state.current.zero = zero;
      counter.current?.classList.toggle(styles.zero, zero);
    }
    stage.current?.style.setProperty("--dim", (fall * 0.22).toFixed(3));
    fade(lost.current, reduced ? 1 : smooth(span(progress, 0.9, 0.94)));

    headlines.current?.set(progress, reduced);
  }, []);

  const section = useSectionProgress<HTMLElement>(apply);

  return (
    <section ref={section} aria-label={NAME} className={`${styles.section} ${styles.callSection}`}>
      <div ref={stage} className={`${styles.stage} ${styles.dimStage}`} data-testid={`stage-${NAME}`}>
        <div className={`home-shell ${styles.inner}`}>
          <StepHeadlines ref={headlines} steps={STEPS} bounds={BOUNDS} />
          <div className={styles.callLayout}>
            <div ref={ringer} className={styles.ringer}>
              <div ref={rings} className={styles.rings} aria-hidden="true"><span /><span /><span /></div>
              <div className={styles.shaker}>
                <div className={`${styles.phone} ${styles.callPhone} font-sans`} role="img" aria-label="Phone ringing with a call from a new customer. Nobody answers, the call ends, and the customer calls Next Guy Plumbing.">
                  <div className={`${styles.screen} ${styles.callScreen}`}>
                    <div className={styles.island} />
                    <div ref={callUi} className={styles.callUi}>
                      <span className={styles.callLabel}>Incoming call</span>
                      <span className={styles.callAvatar}><User aria-hidden="true" /></span>
                      <span className={styles.callName}>New customer</span>
                      <span className={styles.callNumber}>(817) 555 0142</span>
                      <span className={styles.callButtons}>
                        <span><i className={styles.decline}><PhoneOff aria-hidden="true" /></i>Decline</span>
                        <span><i className={styles.answer}><Phone aria-hidden="true" /></i>Answer</span>
                      </span>
                    </div>
                    <div ref={screenDim} className={styles.screenDim} />
                    <div className={styles.endedWrap}>
                      <div ref={ended} className={styles.ended} style={{ opacity: 0, visibility: "hidden" }}>Call ended</div>
                      <div ref={next} className={styles.nextCard} data-testid="next-call" style={{ opacity: 0, visibility: "hidden" }}>
                        <span className={styles.ringDot} />
                        Calling: Next Guy Plumbing...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div ref={counter} className={styles.counter}>
              <span ref={amount} className={`${styles.amount} font-display`} data-testid="money">{money(JOB)}</span>
              <span ref={lost} className={`${styles.lost} font-sans`} style={{ opacity: 0, visibility: "hidden" }}>One missed call.</span>
            </div>
          </div>
          <StepCaptions steps={STEPS} />
        </div>
      </div>
    </section>
  );
}
