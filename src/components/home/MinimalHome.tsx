import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import headshot from "@/assets/zain-headshot.png";
import { LIFE_NOTES, todaysNoteIndex } from "@/data/lifeNotes";

export type NpTheme = "dark" | "light";
const KEY = "home-theme";

export function useNpTheme() {
  const [theme, setTheme] = useState<NpTheme>(() =>
    typeof window !== "undefined" && localStorage.getItem(KEY) === "dark" ? "dark" : "light",
  );
  useEffect(() => { localStorage.setItem(KEY, theme); }, [theme]);
  return [theme, setTheme] as const;
}

const NAV = [
  { label: "Services", to: "/services" },
  { label: "Books", to: "/books" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
  { label: "The Z Letter", to: "/#z-letter" },
];

export function MinimalHeader({ theme, onToggle }: { theme: NpTheme; onToggle: () => void }) {
  return (
    <header className="sticky top-0 z-40 px-4 py-3">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 rounded-[28px] bg-white px-3 py-2 shadow-[0_10px_28px_rgba(10,15,26,0.08)] sm:rounded-full sm:px-4">
        <div className="flex w-full items-center justify-between sm:w-auto">
          <Link to="/" className="font-display text-[18px] text-[#0A0F1A]">Zain Adtani</Link>
          <button type="button" onClick={onToggle} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} className="pill-nav inline-flex sm:hidden">
            {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
        <nav aria-label="Main" className="flex flex-wrap items-center justify-center gap-1 text-[14px]">
          {NAV.map((n) => (
            <a key={n.label} href={n.to} className="pill-nav inline-flex">{n.label}</a>
          ))}
          <a href="https://calendly.com/zkadtani" target="_blank" rel="noopener noreferrer" className="btn-cta !px-4 !py-2 text-[14px]">Book a Call</a>
          <button type="button" onClick={onToggle} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} className="pill-nav hidden sm:inline-flex">
            {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        </nav>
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
    <section className="mx-auto max-w-6xl px-4 pb-6 pt-2">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="bubble relative flex flex-col items-center gap-6 p-6 md:flex-row md:p-8 lg:col-span-7">
          <img src={headshot} alt="Zain Adtani" className="h-44 w-44 shrink-0 rounded-[26px] object-cover shadow-[0_12px_28px_rgba(10,15,26,0.12)] md:h-56 md:w-52" width={640} height={640} fetchPriority="high" />
          <div>
            <p className="eyebrow">Hey friends</p>
            <h1 className="mt-1 text-[42px] leading-none text-[#0A0F1A] md:text-[56px]">
              I'm Zain.
              <Swoosh />
            </h1>
            <div className="mt-4 space-y-3 text-[16px] leading-relaxed text-[#0A0F1A]/80">
              <p>Zain Adtani is an AI consultant, author of <Link to="/#books" className="font-semibold text-[#447BBE] underline underline-offset-4">3 books</Link>, and a licensed financial professional. He helps families and local businesses protect what they build.</p>
              <p>Through <Link to="/services" className="font-semibold text-[#447BBE] underline underline-offset-4">Adtani Education Ventures</Link>, he builds simple AI systems that save local businesses time and catch the calls they miss.</p>
              <p>He also writes <Link to="/the-z-letter" className="font-semibold text-[#447BBE] underline underline-offset-4">The Z Letter</Link>, a short daily note on AI, money, and building.</p>
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2">
            <ArrowHint />
          </div>
        </div>

        <div className="grid gap-4 lg:col-span-5">
          <div className="bubble bubble-navy p-6">
            <h2 className="text-[28px] text-[#E9E4A6]">New</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-white">{LIFE_NOTES[idx]}</p>
            <p className="mt-3 text-[14px] text-[#E9E4A6]">{dateLabel} · <Link to="/lifenotes" className="underline underline-offset-4">See all notes</Link></p>
          </div>
          <div id="start" className="bubble scroll-mt-24 p-6">
            <h2 className="text-[28px] text-[#0A0F1A]">Start here</h2>
            <ul className="mt-3 space-y-2 text-[16px]">
              <li><Link to="/missed-call-calculator" className="font-semibold text-[#447BBE] underline underline-offset-4">Free Missed Call Calculator</Link></li>
              <li><Link to="/owner-stress-test" className="font-semibold text-[#447BBE] underline underline-offset-4">Take the Owner Stress Test</Link></li>
              <li><a href="https://calendly.com/zkadtani" {...ext} className="font-semibold text-[#447BBE] underline underline-offset-4">Book a Call</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="bubble p-6 sm:col-span-2">
          <h2 className="text-[28px] text-[#0A0F1A]">Elsewhere</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[16px]">
            <li><a href="https://www.linkedin.com/in/zainadtani" {...ext} className="font-semibold text-[#447BBE] underline underline-offset-4">LinkedIn</a></li>
            <li><a href="https://www.instagram.com/adtanieducationventures" {...ext} className="font-semibold text-[#447BBE] underline underline-offset-4">Instagram</a></li>
            <li><a href="https://www.youtube.com/@BuildThenProtect" {...ext} className="font-semibold text-[#447BBE] underline underline-offset-4">YouTube</a></li>
          </ul>
        </div>
        <a href="https://calendly.com/zkadtani" {...ext} className="bubble bubble-hay flex flex-col justify-center p-6 text-[#0A0F1A]">
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em]">Free first call</p>
          <p className="mt-2 font-display text-[28px] leading-none">Book a Call</p>
          <p className="mt-2 text-[14px]">Thirty minutes. No pitch.</p>
        </a>
      </div>
    </section>
  );
}
