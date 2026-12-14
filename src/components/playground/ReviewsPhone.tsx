import { useCallback, useRef } from "react";
import { Check } from "lucide-react";
import styles from "@/pages/Playground.module.css";
import StepHeadlines, { StepCaptions, type StepHeadlinesHandle } from "./StepHeadlines";
import { clamp01, smooth, span, useSectionProgress } from "./useSectionProgress";

const NAME = "THE REVIEWS SYSTEM";
const BUSINESS = "Maple Street Plumbing";
const STEPS = [
  { label: "AUDIT", headline: "First we look" },
  { label: "SETUP", headline: "Then we set it up" },
  { label: "REVIEWS ROLL IN", headline: "Reviews start coming in" },
  { label: "YOU REPLY IN MINUTES", headline: "You answer in minutes, not days" },
];
/** The reply beat gets the most scroll: the last 38 percent. */
const BOUNDS = [0, 0.2, 0.38, 0.62];

const CHECKS = ["Google profile", "Photos", "Reviews"];
const SCANNED_AT = [0.06, 0.11, 0.16];
const DONE_AT = [0.22, 0.25, 0.28];

/** Oldest first. The last one is the newest and lands on top. */
const REVIEWS = [
  { initials: "MT", name: "Marcus T.", time: "6m ago", text: "Showed up on time and fixed it fast." },
  { initials: "PS", name: "Priya S.", time: "2m ago", text: "Fair price. Would call again." },
  { initials: "DR", name: "Dana R.", time: "now", text: "Cleaned up after the job too." },
];
const ARRIVES_AT = [0.4, 0.47, 0.54];
/** Distance between stacked notifications, in px. Matches the card height in the styles. */
const SLOT = 102;
const REPLY = "Thank you, Dana! We are glad we could get you back up and running. Call us any time.";
const STAR = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z";

type Node = HTMLElement | SVGElement | null;

export default function ReviewsPhone() {
  const nodes = useRef<Record<string, Node>>({});
  const bind = (key: string) => (node: Node) => { nodes.current[key] = node; };
  const headlines = useRef<StepHeadlinesHandle>(null);
  const flags = useRef<Record<string, string>>({});

  const apply = useCallback((progress: number, reduced: boolean) => {
    const get = (key: string) => nodes.current[key];
    /** Writes an attribute only when its value changes. */
    const mark = (key: string, name: string, value: string) => {
      const id = `${key}:${name}`;
      if (flags.current[id] === value) return;
      flags.current[id] = value;
      get(key)?.setAttribute(name, value);
    };
    const fade = (key: string, opacity: number) => {
      const node = get(key);
      if (!node) return;
      node.style.opacity = String(opacity);
      node.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
    };

    // Beat 1 and 2: the audit screen.
    const audit = span(progress, 0, BOUNDS[1]);
    const ring = get("ring");
    if (ring) ring.style.strokeDashoffset = String(1 - (0.08 + 0.92 * audit));
    const sweep = 1 - Math.abs(((audit * 3) % 2) - 1);
    const scan = get("scan");
    if (scan) {
      scan.style.transform = `translate3d(0, ${(sweep * 100).toFixed(2)}%, 0)`;
      scan.style.opacity = String(1 - span(progress, 0.18, 0.22));
    }
    CHECKS.forEach((_, index) => {
      const state = progress >= DONE_AT[index] ? "done" : progress >= SCANNED_AT[index] ? "scanned" : "idle";
      mark(`check${index}`, "data-state", state);
    });
    const toggle = smooth(span(progress, 0.29, 0.35));
    const knob = get("knob");
    if (knob) knob.style.transform = `translate3d(${(toggle * 16).toFixed(2)}px, 0, 0)`;
    mark("toggle", "data-on", String(toggle > 0.5));
    fade("audit", 1 - smooth(span(progress, 0.355, 0.395)));

    // Beat 3: notifications drop in, newest on top. Beat 4: older ones step aside.
    const arrived = ARRIVES_AT.map((at) => smooth(span(progress, at, at + 0.05)));
    const leave = smooth(span(progress, BOUNDS[3], BOUNDS[3] + 0.04));
    REVIEWS.forEach((_, index) => {
      const note = get(`note${index}`);
      if (!note) return;
      const pushed = arrived.slice(index + 1).reduce((sum, value) => sum + value, 0);
      const older = index < REVIEWS.length - 1;
      const y = pushed * SLOT - (1 - arrived[index]) * (SLOT + 48) + (older ? leave * 24 : 0);
      const opacity = arrived[index] * (older ? 1 - leave : 1);
      note.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      note.style.opacity = String(opacity);
      note.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
      const stars = span(progress, ARRIVES_AT[index] + 0.025, ARRIVES_AT[index] + 0.07);
      for (let star = 0; star < 5; star += 1) {
        const fill = get(`star${index}-${star}`);
        if (fill) fill.style.opacity = String(clamp01(stars * 5 - star));
      }
    });

    // Beat 4: the reply types with the scroll, and untypes on the way back up.
    const shown = smooth(span(progress, 0.63, 0.66));
    const reply = get("reply");
    if (reply) reply.style.transform = `translate3d(0, ${((1 - shown) * 14).toFixed(2)}px, 0)`;
    fade("reply", shown);
    const count = reduced ? REPLY.length : Math.round(REPLY.length * span(progress, 0.66, 0.9));
    if (flags.current.count !== String(count)) {
      flags.current.count = String(count);
      const typed = get("typed");
      if (typed) typed.textContent = REPLY.slice(0, count);
    }
    mark("reply", "data-typing", String(!reduced && shown > 0.5 && count < REPLY.length));
    fade("pill", reduced ? 1 : smooth(span(progress, 0.9, 0.94)));

    headlines.current?.set(progress, reduced);
  }, []);

  const section = useSectionProgress<HTMLElement>(apply);

  return (
    <section ref={section} aria-label={NAME} className={`${styles.section} ${styles.reviewsSection}`}>
      <div className={styles.stage} data-testid={`stage-${NAME}`}>
        <div className={`home-shell ${styles.inner}`}>
          <StepHeadlines ref={headlines} steps={STEPS} bounds={BOUNDS} />
          <div className={styles.fit}>
            <div className={`${styles.phone} font-sans`} role="img" aria-label={`Phone screen for ${BUSINESS}: a profile check, review requests switched on, three new five star reviews, and a reply sent in 4 minutes.`}>
              <div className={`${styles.screen} ${styles.lockScreen}`}>
                <div className={styles.island} />
                <div className={styles.status}><span>9:41</span><span className={styles.battery} /></div>

                <div ref={bind("audit")} className={styles.audit}>
                  <div className={styles.scanArea}>
                    <div className={styles.profile}>
                      <span className={styles.profileAvatar}>
                        <svg viewBox="0 0 44 44" aria-hidden="true">
                          <circle cx={22} cy={22} r={20} className={styles.ringTrack} />
                          <circle ref={bind("ring")} cx={22} cy={22} r={20} pathLength={1} className={styles.ringFill} />
                        </svg>
                        MS
                      </span>
                      <span className={styles.profileName}>{BUSINESS}</span>
                    </div>
                    <ul className={styles.checks}>
                      {CHECKS.map((label, index) => (
                        <li key={label} ref={bind(`check${index}`)} data-state="idle">
                          <span className={styles.checkIcon}><Check size={12} strokeWidth={3.5} aria-hidden="true" /></span>
                          {label}
                        </li>
                      ))}
                    </ul>
                    <div className={styles.scanTrack}><div ref={bind("scan")} className={styles.scanLine} /></div>
                  </div>
                  <div ref={bind("toggle")} className={styles.toggleRow} data-on="false">
                    Review requests
                    <span className={styles.switch}><span ref={bind("knob")} className={styles.knob} /></span>
                  </div>
                </div>

                <div className={styles.feed}>
                  {REVIEWS.map(({ initials, name, time, text }, index) => (
                    <div key={name} ref={bind(`note${index}`)} className={styles.note} data-testid={`review-${index + 1}`} style={{ opacity: 0, visibility: "hidden" }}>
                      <span className={styles.noteAvatar}>{initials}</span>
                      <span className={styles.noteName}>{name}</span>
                      <span className={styles.noteTime}>{time}</span>
                      <span className={styles.stars}>
                        {[0, 1, 2, 3, 4].map((star) => (
                          <svg key={star} viewBox="0 0 20 20" aria-hidden="true">
                            <path d={STAR} className={styles.starEmpty} />
                            <path ref={bind(`star${index}-${star}`)} d={STAR} fill="#F5B301" style={{ opacity: 0 }} />
                          </svg>
                        ))}
                      </span>
                      <span className={styles.noteText}>{text}</span>
                    </div>
                  ))}
                  <div ref={bind("reply")} className={styles.reply} data-testid="reply" data-typing="false" style={{ opacity: 0, visibility: "hidden" }}>
                    <span className={styles.replyHead}><strong>{BUSINESS}</strong><em>Reply</em></span>
                    <span className={styles.replyText}>
                      <span ref={bind("typed")} data-testid="typed" />
                      <span className={styles.caret} />
                    </span>
                    <span ref={bind("pill")} className={styles.pill} style={{ opacity: 0, visibility: "hidden" }}>Replied in 4 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <StepCaptions steps={STEPS} />
        </div>
      </div>
    </section>
  );
}
