import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import "@/styles/prophet.css";

// ---------- Data ----------
type Event = { emoji: string; text: string };
type Book = { label: string; events: Event[] };

const BOOKS: Book[] = [
  {
    label: "BOOK 1 — THE PHILOSOPHER'S STONE",
    events: [
      { emoji: "🔮", text: "Harry discovers he is a wizard" },
      { emoji: "🦉", text: "First letter from Hogwarts arrives" },
      { emoji: "🚂", text: "Platform 9¾ and the Hogwarts Express" },
      { emoji: "🧙", text: "The Sorting Hat places Harry in Gryffindor" },
      { emoji: "⚡", text: "Natural Seeker — first flying lesson" },
      { emoji: "🪞", text: "The Mirror of Erised shows his deepest desire" },
      { emoji: "🐉", text: "Norbert the illegal dragon" },
      { emoji: "🏆", text: "Quirrell and the Stone — Harry survives. Again." },
    ],
  },
  {
    label: "BOOK 2 — THE CHAMBER OF SECRETS",
    events: [
      { emoji: "🚗", text: "Flying the Ford Anglia to Hogwarts" },
      { emoji: "🐍", text: "Harry speaks Parseltongue — school turns" },
      { emoji: "📖", text: "Tom Riddle's enchanted diary" },
      { emoji: "🕷️", text: "Follow the spiders to Aragog" },
      { emoji: "🗡️", text: "The sword of Gryffindor from the hat" },
      { emoji: "💀", text: "The Basilisk — Harry kills it. Twelve years old." },
    ],
  },
  {
    label: "BOOK 3 — THE PRISONER OF AZKABAN",
    events: [
      { emoji: "🐺", text: "Professor Lupin — the best Defense teacher" },
      { emoji: "⏰", text: "Hermione's time turner" },
      { emoji: "🦌", text: "Expecto Patronum — the stag appears" },
      { emoji: "🗺️", text: "The Marauder's Map: I solemnly swear" },
      { emoji: "🐀", text: "Scabbers is Peter Pettigrew" },
      { emoji: "⏪", text: "Saving Sirius and Buckbeak" },
    ],
  },
  {
    label: "BOOK 4 — THE GOBLET OF FIRE",
    events: [
      { emoji: "🔥", text: "The Triwizard Tournament begins" },
      { emoji: "🐲", text: "Hungarian Horntail — first task" },
      { emoji: "🌊", text: "Gillyweed — second task underwater" },
      { emoji: "🌀", text: "The Portkey in the maze — third task" },
      { emoji: "💀", text: '"Kill the spare." Cedric dies.' },
      { emoji: "🩸", text: "Voldemort returns. The graveyard." },
    ],
  },
  {
    label: "BOOK 5 — THE ORDER OF THE PHOENIX",
    events: [
      { emoji: "🏠", text: "Grimmauld Place. The Order." },
      { emoji: "✊", text: "Dumbledore's Army — Harry teaches" },
      { emoji: "📜", text: "Umbridge takes Hogwarts" },
      { emoji: "🔮", text: "The Department of Mysteries" },
      { emoji: "💔", text: "Sirius falls through the veil" },
    ],
  },
  {
    label: "BOOK 6 — THE HALF-BLOOD PRINCE",
    events: [
      { emoji: "🖊️", text: "The Prince's annotated potions book" },
      { emoji: "💊", text: "Felix Felicis — liquid luck" },
      { emoji: "🧪", text: "Hunting Horcruxes with Dumbledore" },
      { emoji: "🏰", text: "The Astronomy Tower" },
      { emoji: "💀", text: '"Severus... please."' },
      { emoji: "🪄", text: "Snape kills Dumbledore. Harry screams." },
    ],
  },
  {
    label: "BOOK 7 — THE DEATHLY HALLOWS",
    events: [
      { emoji: "🔺", text: "The Deathly Hallows — three objects of legend" },
      { emoji: "💒", text: "The wedding. Death Eaters arrive." },
      { emoji: "🏕️", text: "Months in the wilderness, searching" },
      { emoji: "🐍", text: "Nagini at Godric's Hollow" },
      { emoji: "🦌", text: "The silver doe leads Harry to the sword" },
      { emoji: "💀", text: '"Here lies a free elf." Dobby dies.' },
      { emoji: "🏦", text: "Gringotts. Dragon escape." },
      { emoji: "🏰", text: "The Battle of Hogwarts" },
      { emoji: "📖", text: "Snape's memories — the truth. Finally." },
      { emoji: "🫀", text: "Harry walks into the forest to die" },
      { emoji: "👁️", text: '"Always."' },
      { emoji: "✨", text: "Harry defeats Voldemort. It is over." },
      { emoji: "👴", text: 'Nineteen years later. "All was well."' },
    ],
  },
];

const WORLD_CARDS = [
  { emoji: "🏰", title: "Hogwarts School", text: "School of Witchcraft and Wizardry. Founded by four wizards. Sorted by a hat. Protected by magic older than memory." },
  { emoji: "🪄", title: "The Four Houses", text: "Gryffindor, Slytherin, Ravenclaw, Hufflepuff. Your house is your identity. Choose your loyalty wisely." },
  { emoji: "📜", title: "The Ministry of Magic", text: "Hidden from Muggles. Run by wizards. Corrupt more than once. Power corrupts. Even magical power." },
  { emoji: "💀", title: "Voldemort", text: "Tom Riddle. Orphan. Prodigy. Monster. The greatest dark wizard of his age. Defeated by love, not magic." },
  { emoji: "⚡", title: "The Chosen One", text: "A boy who lived when he should have died. Marked by the killing curse. Destined before he could walk." },
  { emoji: "🔮", title: "The Prophecy", text: "Neither can live while the other survives. Spoken before Harry was born. The weight of the world in one sentence." },
];

const BOOK_CARDS = [
  { dot: "#8B4513", title: "The Philosopher's Stone", tag: "Where it all begins.", n: 1 },
  { dot: "#16A34A", title: "The Chamber of Secrets", tag: "The heir has returned.", n: 2 },
  { dot: "#447BBE", title: "The Prisoner of Azkaban", tag: "The best in the series.", n: 3 },
  { dot: "#DC2626", title: "The Goblet of Fire", tag: "Everything changes here.", n: 4 },
  { dot: "#1F2937", title: "The Order of the Phoenix", tag: "The longest. Worth it.", n: 5 },
  { dot: "#FACC15", title: "The Half-Blood Prince", tag: "You will not see it coming.", n: 6 },
  { dot: "#F1F5F9", title: "The Deathly Hallows", tag: "The ending you deserve.", n: 7 },
];

const STATS = [
  { num: 7, suffix: "", label: "Books" },
  { num: 1997, suffix: "", label: "First Published" },
  { num: 500, suffix: "M+", label: "Copies Sold" },
];

const CHAPTER_SONGS = [
  {
    chapter: 1,
    title: "The Boy Who Lived",
    summary: "Voldemort attacks the Potters, baby Harry survives, and Dumbledore leaves him with the Dursleys.",
    embedUrl: "https://suno.com/embed/7775f7ce-b30d-4ebd-94e8-ad71211e7b69",
  },
  {
    chapter: 2,
    title: "The Vanishing Glass",
    summary: "Harry grows up with the Dursleys, gets bullied by Dudley, and strange magic at the zoo makes the glass vanish.",
    embedUrl: "https://suno.com/embed/3a09e3d2-52ee-4403-ae1d-9b17b049501c",
  },
  {
    chapter: 3,
    title: "The Letters from No One",
    summary: "Mysterious letters from Hogwarts keep arriving no matter where Uncle Vernon moves the family.",
    embedUrl: "https://suno.com/embed/32cbfd76-3b08-4044-8739-0d3927b5c821",
  },
  {
    chapter: 4,
    title: "The Keeper of the Keys",
    summary: "Hagrid bursts into the hut on the rock, rescues Harry from the Dursleys, and delivers his Hogwarts letter.",
    embedUrl: "https://suno.com/embed/29aaca2e-344a-4bbf-ab0c-7b91e98b36b9",
  },
];

// ---------- Hooks ----------
function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ---------- Components ----------
const INK = "#151412";
const PAPER = "#F4ECDA";

// Each cloud is a cluster of circles [cx, cy, r] drawn as one outlined shape.
const CLOUDS: [number, number, number][][] = [
  [[150, 92, 40], [205, 72, 50], [265, 92, 40], [210, 108, 45]],
  [[-20, 300, 90], [80, 250, 110], [200, 280, 85], [290, 322, 60], [130, 335, 90], [20, 345, 70]],
  [[430, 150, 60], [500, 115, 75], [590, 130, 65], [655, 165, 45], [540, 172, 70], [460, 182, 50]],
  [[560, 400, 80], [660, 350, 105], [790, 330, 120], [920, 360, 100], [1010, 410, 70], [780, 425, 110], [650, 432, 80], [900, 432, 85]],
  [[1050, 140, 55], [1120, 100, 80], [1220, 120, 70], [1290, 160, 50], [1170, 166, 70], [1090, 176, 45]],
  [[1260, 330, 80], [1360, 280, 110], [1470, 310, 95], [1400, 362, 90], [1300, 382, 60]],
];

const InkClouds = () => (
  <svg
    className="prophet-clouds"
    viewBox="0 0 1440 520"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <pattern id="prophet-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="0.9" />
      </pattern>
      <filter id="prophet-rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
      </filter>
      {CLOUDS.map((c, i) => (
        <clipPath id={`prophet-cloud-${i}`} key={i}>
          {c.map(([x, y, r], j) => (
            <circle key={j} cx={x} cy={y} r={r} />
          ))}
        </clipPath>
      ))}
    </defs>
    <g filter="url(#prophet-rough)">
      {CLOUDS.map((c, i) => {
        const dots = (props: React.SVGProps<SVGCircleElement>) =>
          c.map(([x, y, r], j) => <circle key={j} cx={x} cy={y} r={r} {...props} />);
        return (
          <g key={i}>
            {/* outline of the whole cloud */}
            <g>{dots({ fill: PAPER, stroke: INK, strokeWidth: 4.5 })}</g>
            <g>{dots({ fill: PAPER })}</g>
            {/* hatch shading, kept to the lower part by the lifted cream copy */}
            <g>{dots({ fill: "url(#prophet-hatch)" })}</g>
            <g clipPath={`url(#prophet-cloud-${i})`}>
              <g transform="translate(-12 -34)">
                <g>{dots({ fill: PAPER, stroke: INK, strokeWidth: 2.4 })}</g>
                <g>{dots({ fill: PAPER })}</g>
              </g>
            </g>
          </g>
        );
      })}
    </g>
  </svg>
);

const Ornament = () => (
  <div className="prophet-ornament" aria-hidden="true">
    <i />
  </div>
);

const Stat = ({ num, suffix, label }: { num: number; suffix: string; label: string }) => {
  return (
    <div className="text-center px-1">
      <div className="prophet-stat-num">
        {num}
        {suffix}
      </div>
      <div className="prophet-kicker prophet-stat-label">{label}</div>
    </div>
  );
};

const FadeUp = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  return (
    <div
      ref={ref}
      data-reveal
      style={{
        height: "100%",
        minWidth: 0,
        opacity: 1,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

// The emoji stays in the data. On the page it is shown as a plain ink ornament.
const WorldCard = ({ title, text }: { emoji: string; title: string; text: string }) => {
  return (
    <div className="prophet-card">
      <div style={{ maxWidth: 120, marginBottom: 16 }}>
        <Ornament />
      </div>
      <h3 className="mb-2">{title}</h3>
      <p>{text}</p>
    </div>
  );
};

const TimelineEvent = ({
  text,
  side,
  index,
  number,
  meta,
}: {
  emoji: string;
  text: string;
  side: "left" | "right";
  index: number;
  number: number;
  meta: string;
}) => {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const delay = (index % 8) * 0.08;
  const translate = inView ? "translateY(0)" : "translateY(6px)";
  // Split at the dash so the first part is the headline. Every word is still shown.
  const cut = text.indexOf(" — ");
  const head = cut === -1 ? text : text.slice(0, cut);
  const sub = cut === -1 ? null : text.slice(cut + 1);
  return (
    <div
      ref={ref}
      data-reveal
      className={`relative md:w-1/2 ${side === "left" ? "md:pr-12 md:self-start" : "md:pl-12 md:self-end md:ml-auto"}`}
      style={{
        minWidth: 0,
        opacity: 1,
        transform: translate,
        transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
      }}
    >
      {/* Ink dot on the center rule */}
      <div className="prophet-dot hidden md:block" style={{ [side === "left" ? "right" : "left"]: "-5px" }} />
      <div
        className="prophet-moment"
        style={{
          marginLeft: side === "right" ? "auto" : undefined,
          marginRight: side === "left" ? "auto" : undefined,
        }}
      >
        <span className="prophet-tape" aria-hidden="true" />
        <span className="prophet-mark" aria-hidden="true">
          {number}
        </span>
        <span className="prophet-moment-text">
          <span className="prophet-moment-head">{head}</span>{" "}
          {sub ? (
            <span className="prophet-moment-sub">{sub}</span>
          ) : (
            <span className="prophet-moment-sub" data-meta aria-hidden="true">
              {meta}
            </span>
          )}
        </span>
      </div>
    </div>
  );
};

const BookCard = ({ title, tag, n }: { dot: string; title: string; tag: string; n: number }) => {
  return (
    <div className="prophet-card flex flex-col" style={{ padding: 20, minWidth: 220 }}>
      <span className="prophet-mark" aria-hidden="true" style={{ marginBottom: 14 }}>
        {n}
      </span>
      <h3 className="mb-1" style={{ fontSize: 19 }}>
        {title}
      </h3>
      <p className="italic mb-4">{tag}</p>
      <a
        href={`https://www.amazon.com/s?k=harry+potter+${n}+book`}
        target="_blank"
        rel="noopener noreferrer"
        className="prophet-link mt-auto"
      >
        Find on Amazon →
      </a>
    </div>
  );
};

// ---------- Page ----------
const HarryPotter = () => {
  const [showTip, setShowTip] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const el = new Audio("/audio/harry-potter-audible-intro.mp3");
    el.loop = true;
    el.volume = 0.3;
    audioRef.current = el;
    return () => {
      el.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (audioPlaying) {
      el.pause();
      setAudioPlaying(false);
    } else {
      el.play().catch(() => {});
      setAudioPlaying(true);
    }
  };

  useEffect(() => {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = prev;
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="prophet">
      <Helmet>
        <title>Harry Potter World — Zain Adtani</title>
        <meta name="description" content="Seven books. One journey. Every moment that mattered." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Oswald:wght@700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=UnifrakturCook:wght@700&display=swap"
        />
      </Helmet>

      <div className="prophet-body">
        {/* Back button */}
        <div className="container mx-auto px-6 max-w-6xl pt-6 absolute top-0 left-0 right-0" style={{ zIndex: 10 }}>
          <Link to="/" className="prophet-back">
            ← Back to Home
          </Link>
        </div>

        {/* SECTION 1: HERO */}
        <section className="prophet-hero">
          <InkClouds />

          {/* Content */}
          <div className="prophet-hero-inner">
            <p className="prophet-kicker prophet-hero-kicker-rule prophet-fade" style={{ animationDelay: "0.3s" }}>
              ✦ THE WIZARDING WORLD ✦
            </p>
            <h1 className="prophet-title prophet-fade" style={{ animationDelay: "0.5s" }}>
              Harry Potter World
            </h1>
            <p className="prophet-tagline prophet-fade" style={{ animationDelay: "0.7s" }}>
              Seven books. One journey. Every moment that mattered.
            </p>
            <div
              className="prophet-fade mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
              style={{ animationDelay: "0.9s" }}
            >
              <button onClick={() => scrollTo("timeline")} className="prophet-btn">
                Explore the Timeline →
              </button>
              <button onClick={() => scrollTo("books")} className="prophet-btn prophet-btn-outline">
                Find the Books →
              </button>
            </div>
          </div>

          {/* Scroll indicator */}
          <button onClick={() => scrollTo("stats")} aria-label="Scroll down" className="prophet-scroll">
            ↓
          </button>
        </section>

        {/* Masthead rule */}
        <div className="prophet-rule-double" role="presentation" />

        {/* SECTION 2: STATS BAR */}
        <section id="stats" className="prophet-stats w-full">
          <div className="prophet-stats-grid container mx-auto max-w-6xl px-0 grid grid-cols-3">
            {STATS.map((s) => (
              <Stat key={s.label} num={s.num} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </section>

        {/* SECTION 3: THE WORLD */}
        <section id="world" className="py-20">
          <div className="container mx-auto px-6 max-w-6xl">
            <FadeUp>
              <p className="prophet-kicker">The Wizarding World</p>
              <h2 className="prophet-headline mt-3">Before the Timeline. The World Itself.</h2>
              <hr className="prophet-rule-short" />
            </FadeUp>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [&>*]:min-w-0">
              {WORLD_CARDS.map((c, i) => (
                <FadeUp key={c.title} delay={i * 0.05}>
                  <WorldCard {...c} />
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: TIMELINE */}
        <section id="timeline" className="pt-20 pb-10">
          <div className="container mx-auto px-6 max-w-6xl">
            <FadeUp>
              <p className="prophet-kicker">The Complete Story</p>
              <h2 className="prophet-headline mt-3">Every Moment. In Order.</h2>
              <hr className="prophet-rule-short" />
            </FadeUp>
          </div>

          <div className="mt-16 flex flex-col">
            {BOOKS.map((book, bi) => {
              let evIdx = 0;
              const [bookNumber, ...rest] = book.label.split(" — ");
              const bookTitle = rest.join(" — ");
              return (
                <div key={book.label}>
                  {/* Book header band */}
                  <FadeUp>
                    <div className="prophet-band" role="heading" aria-level={3} aria-label={book.label}>
                      <div className="prophet-kicker">{bookNumber}</div>
                      <div className="prophet-band-title">{bookTitle}</div>
                      <Ornament />
                    </div>
                  </FadeUp>
                  {/* Events */}
                  <div className="container mx-auto px-6 max-w-6xl">
                    <div className="relative py-12">
                      <div className="prophet-line hidden md:block" />
                      <div className="flex flex-col gap-8 md:gap-6">
                        {book.events.map((e, i) => {
                          const globalIdx = bi * 100 + evIdx++;
                          const side: "left" | "right" = i % 2 === 0 ? "left" : "right";
                          return (
                            <TimelineEvent
                              key={`${book.label}-${i}`}
                              emoji={e.emoji}
                              text={e.text}
                              side={side}
                              index={globalIdx}
                              number={i + 1}
                              meta={bookTitle.toLowerCase()}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4.5: CHAPTER SONGS */}
        <section id="chapter-songs" className="py-20">
          <div className="container mx-auto px-6 max-w-6xl">
            <FadeUp>
              <p className="prophet-kicker">Book 1: The Philosopher's Stone</p>
              <h2 className="prophet-headline mt-3">Chapter Songs</h2>
              <p className="prophet-lede mt-4 max-w-2xl mx-auto">
                A custom song for each chapter. Play it while you read.
              </p>
            </FadeUp>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 [&>*]:min-w-0">
              {CHAPTER_SONGS.map((song, i) => (
                <FadeUp key={song.chapter} delay={i * 0.05}>
                  <div className="prophet-card" style={{ padding: 24 }}>
                    <div className="prophet-kicker" style={{ textAlign: "left", marginBottom: 6 }}>
                      Chapter {song.chapter}
                    </div>
                    <h3 className="mb-2">{song.title}</h3>
                    <p className="mb-4">{song.summary}</p>
                    <div className="prophet-embed">
                      <iframe
                        src={song.embedUrl}
                        title={`Chapter ${song.chapter}: ${song.title}`}
                        loading="lazy"
                        allow="autoplay"
                      />
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: BOOKS */}
        <section id="books" className="prophet-books py-20">
          <div className="container mx-auto px-6 max-w-6xl">
            <FadeUp>
              <p className="prophet-kicker">Read the Series</p>
              <h2 className="prophet-headline mt-3">Start at Book One. Don't Skip.</h2>
              <hr className="prophet-rule-short" />
            </FadeUp>

            <div className="mt-12">
              {/* Horizontal scroll on mobile, grid on desktop */}
              <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5 [&>*]:min-w-0">
                {BOOK_CARDS.map((b) => (
                  <BookCard key={b.title} {...b} />
                ))}
              </div>
              <div className="md:hidden flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 snap-x">
                {BOOK_CARDS.map((b) => (
                  <div key={b.title} className="snap-start shrink-0 w-[260px]">
                    <BookCard {...b} />
                  </div>
                ))}
              </div>
            </div>

            <FadeUp delay={0.1}>
              <div className="mt-12 flex flex-col items-center gap-4">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <a
                    href="https://www.amazon.com/s?k=harry+potter+complete+box+set"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prophet-btn"
                  >
                    Get the Full Box Set →
                  </a>
                  <a
                    href="https://www.audible.com/search?keywords=harry+potter+jim+dale"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prophet-btn prophet-btn-outline"
                  >
                    Listen on Audible →
                  </a>
                </div>
                <p className="prophet-note">Jim Dale's narration. Unmatched.</p>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* SECTION 6: CLOSING QUOTE */}
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-6 max-w-4xl text-center relative">
            <span aria-hidden className="prophet-quote-mark">
              &ldquo;
            </span>
            <FadeUp>
              <p className="prophet-quote">
                "It is our choices that show what we truly are, far more than our abilities."
              </p>
              <p className="prophet-kicker prophet-quote-by">— Albus Dumbledore</p>
            </FadeUp>
          </div>
        </section>
      </div>

      {/* Floating snitch */}
      <div
        className="fixed"
        style={{ bottom: 100, right: 24, zIndex: 50 }}
        onMouseEnter={() => setShowTip(true)}
        onMouseLeave={() => setShowTip(false)}
      >
        {showTip && <div className="prophet-tip">I open at the close</div>}
        <div className="prophet-snitch" aria-label="Golden snitch">
          ✦
        </div>
      </div>

      {/* Floating audio toggle */}
      <button
        onClick={toggleAudio}
        aria-label={audioPlaying ? "Turn ambient sound off" : "Turn ambient sound on"}
        className="prophet-sound"
      >
        {audioPlaying ? "Sound On" : "Sound Off"}
      </button>
    </div>
  );
};

export default HarryPotter;
