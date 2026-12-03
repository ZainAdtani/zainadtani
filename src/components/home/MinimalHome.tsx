import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import headshot from "@/assets/zain-headshot.png";
import { LIFE_NOTES, todaysNoteIndex } from "@/data/lifeNotes";

const NAV = [
  { label: "Services", to: "/services" },
  { label: "Books", to: "/books" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
  { label: "The Z Letter", to: "/#z-letter" },
];

export function MinimalHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="home-header home-shell">
      <div className="home-nav" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
        <Link to="/" className="font-display text-lg font-extrabold tracking-tight">Zain Adtani</Link>
        <nav id="primary-nav" aria-label="Main" className={open ? "is-open" : undefined}>
          {NAV.map((n) => (
            <a key={n.label} href={n.to} className="pill-nav" onClick={() => setOpen(false)}>{n.label}</a>
          ))}
        </nav>
        <a href="https://calendly.com/zkadtani" target="_blank" rel="noopener noreferrer" className="btn-cta">Book a Call</a>
        <button type="button" className="home-menu" aria-controls="primary-nav" aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Swoosh() {
  return (
    <svg className="swoosh" viewBox="0 0 220 14" aria-hidden="true">
      <path d="M4 9 C 40 2, 90 13, 130 7 S 190 1, 216 8" fill="none" stroke="#DD5013" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function ArrowHint() {
  return (
    <svg className="hidden h-16 w-16 text-[#D97706] lg:block" viewBox="0 0 80 80" aria-hidden="true">
      <path d="M10 18 C 30 10, 48 28, 46 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 42 L46 50 L54 38" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MinimalHero() {
  const today = new Date();
  const idx = todaysNoteIndex(today);
  const dateLabel = today.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  return (
    <section className="home-shell home-hero">
      <div className="hero-layout">
        <div className="bubble home-pad hero-intro relative">
          <img src={headshot} alt="Zain Adtani" className="hero-headshot" width={697} height={848} fetchPriority="high" />
          <div>
            <p className="eyebrow">Hey friends</p>
            <h1 className="mt-2 w-fit text-[clamp(3rem,5vw,4.5rem)] leading-none">
              I'm Zain.
              <Swoosh />
            </h1>
            <div className="mt-4 space-y-3 text-[16px] leading-relaxed text-[#0A0F1A]/80">
              <p>Zain Adtani is an AI consultant, author of <Link to="/#books" className="font-semibold text-[#447BBE] underline underline-offset-4">4 books</Link>, and a licensed financial professional. He helps families and local businesses protect what they build.</p>
              <p>Through <Link to="/services" className="font-semibold text-[#447BBE] underline underline-offset-4">Adtani Education Ventures</Link>, he builds simple AI systems that save local businesses time and catch the calls they miss.</p>
              <p>He also writes <Link to="/the-z-letter" className="font-semibold text-[#447BBE] underline underline-offset-4">The Z Letter</Link>, a short daily note on AI, money, and building.</p>
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-0 right-0">
            <ArrowHint />
          </div>
        </div>

        <div className="hero-aside grid gap-5">
          <div className="bubble bubble-navy home-pad">
            <h2 className="text-[28px] text-[#E9E4A6]">New</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-white">{LIFE_NOTES[idx]}</p>
            <p className="mt-3 text-[14px] text-[#E9E4A6]">{dateLabel} · <Link to="/lifenotes" className="underline underline-offset-4">See all notes</Link></p>
          </div>
          <div id="start" className="bubble scroll-mt-24 home-pad">
            <h2 className="text-[28px] text-[#0A0F1A]">Start here</h2>
            <ul className="mt-3 space-y-2 text-[16px]">
              <li><Link to="/missed-call-calculator" className="font-semibold text-[#447BBE] underline underline-offset-4">Free Missed Call Calculator</Link></li>
              <li><Link to="/owner-stress-test" className="font-semibold text-[#447BBE] underline underline-offset-4">Take the Owner Stress Test</Link></li>
              <li><a href="https://calendly.com/zkadtani" {...ext} className="font-semibold text-[#447BBE] underline underline-offset-4">Book a Call</a></li>
            </ul>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-5 max-w-3xl px-2 text-center text-[14px] leading-relaxed text-[#0A0F1A]/70">
        This site shares plain financial education and simple AI help for families and local businesses. You will find free tools, books, and ways to work with Zain.
      </p>

      <div className="hero-links mt-5 grid gap-5">
        <div className="bubble home-pad">
          <h2 className="text-[28px] text-[#0A0F1A]">Elsewhere</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[16px]">
            <li><a href="https://www.linkedin.com/in/zainadtani" {...ext} className="font-semibold text-[#447BBE] underline underline-offset-4">LinkedIn</a></li>
            <li><a href="https://www.instagram.com/adtanieducationventures" {...ext} className="font-semibold text-[#447BBE] underline underline-offset-4">Instagram</a></li>
            <li><a href="https://www.youtube.com/@BuildThenProtect" {...ext} className="font-semibold text-[#447BBE] underline underline-offset-4">YouTube</a></li>
          </ul>
        </div>
        <a href="https://calendly.com/zkadtani" {...ext} className="bubble bubble-hay flex flex-col justify-center home-pad text-[#0A0F1A]">
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em]">Free first call</p>
          <p className="mt-2 font-display text-[28px] leading-none">Book a Call</p>
          <p className="mt-2 text-[14px]">Thirty minutes. No pitch.</p>
        </a>
      </div>
    </section>
  );
}
