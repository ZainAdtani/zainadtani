import { NEWSLETTER_HOST, NEWSLETTER_NAME } from "@/data/newsletter";
import { Link, useLocation } from "react-router-dom";
import { Linkedin, Youtube, Mail, Instagram, CalendarDays } from "lucide-react";

const CALENDLY = "https://calendly.com/zkadtani";

const FOOTER_COLUMNS: { heading: string; links: { label: string; to: string }[] }[] = [
  {
    heading: "Start",
    links: [
      { label: "Home", to: "/" },
      { label: "How I can help", to: "/#start" },
      { label: NEWSLETTER_NAME, to: "/#z-letter" },
      { label: "Book a Call", to: CALENDLY },
      { label: "About", to: "/about" },
      { label: "Privacy", to: "/privacy" },
    ],
  },
  {
    heading: "Work with me",
    links: [
      { label: "Services", to: "/services" },
      { label: "Free AI Checkup", to: "/ai-checkup" },
      { label: "Local AI Visibility Partner", to: "/ai-checkup#partner" },
      { label: "Missed Call Calculator", to: "/missed-call-calculator" },
      { label: "Owner Stress Test", to: "/owner-stress-test" },
      { label: "Connect", to: "/connect" },
      { label: "The Family Protection Gap", to: "/family-protection-gap" },
    ],
  },
  {
    heading: "Read and learn",
    links: [
      { label: "Reading library", to: "/books" },
      { label: "Resources", to: "/resources" },
      { label: "Tools", to: "/tools" },
      { label: "Investing", to: "/investing" },
      { label: "Life Notes", to: "/lifenotes" },
      { label: "AI Prompt Library", to: "/ai-prompts" },
      { label: "12 starter prompts", to: "/prompts" },
      { label: "Digital Product HQ", to: "/digital-products" },
    ],
  },
  {
    heading: "Play",
    links: [
      { label: "Z Tiles for Mac", to: "/z-tiles" },
      { label: "iPhone apps", to: "/#apps" },
      { label: "Fun projects", to: "/projects" },
      { label: "The Lab", to: "/lab" },
      { label: "Playground", to: "/playground" },
      { label: "Pokédex", to: "/pokedex" },
      { label: "Harry Potter World", to: "/harry-potter" },
      { label: "Roth IRA Game", to: "/roth-ira-game" },
    ],
  },
];

const FOOTER_SOCIALS = [
  { group: "LinkedIn", label: "Zain", href: "https://www.linkedin.com/in/zainadtani", Icon: Linkedin },
  { group: "LinkedIn", label: "Company", href: "https://www.linkedin.com/company/adtani-education-ventures", Icon: Linkedin },
  { group: "YouTube", label: "Build Then Protect", href: "https://www.youtube.com/@BuildThenProtect", Icon: Youtube },
  { group: "YouTube", label: "History You Missed Daily", href: "https://www.youtube.com/@HistoryYouMissedDaily", Icon: Youtube },
  { group: "YouTube", label: "The AI You Missed", href: "https://www.youtube.com/@theaiyoumissed", Icon: Youtube },
  { group: NEWSLETTER_NAME, label: NEWSLETTER_NAME, href: NEWSLETTER_HOST, Icon: Mail },
  { group: "Instagram", label: "@adtanieducationventures", href: "https://www.instagram.com/adtanieducationventures", Icon: Instagram },
  { group: "Book a Call", label: "Book a Call", href: "https://calendly.com/zkadtani", Icon: CalendarDays },
];

export function SiteFooter() {
  const location = useLocation();
  return (
    <footer className="bg-[#0A0F1A] text-white">
      <div className="home-shell py-9">
        <div className="grid gap-8 lg:grid-cols-[1fr_3fr]">
          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-sm">
            <Link to="/" aria-label="Home" className="inline-flex items-center gap-2 w-fit">
              <svg width="28" height="28" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <line x1="10" y1="12" x2="38" y2="12" stroke="#DD5013" strokeWidth="4" strokeLinecap="round" />
                <line x1="38" y1="12" x2="10" y2="36" stroke="#DD5013" strokeWidth="4" strokeLinecap="round" />
                <line x1="10" y1="36" x2="38" y2="36" stroke="#DD5013" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <span className="font-display font-extrabold text-[15px] text-white">Zain Adtani</span>
            </Link>
            <p className="font-sans text-[13px] leading-relaxed text-white/70">
              Adtani Education Ventures LLC · DFW, Texas
            </p>
            <a
              href={`${NEWSLETTER_HOST}/subscribe`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta w-fit"
            >
              Join {NEWSLETTER_NAME}
            </a>
          </div>

          {/* Sitemap columns */}
          <nav className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4" aria-label="Footer">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-white/50 mb-3">{col.heading}</p>
                <ul className="flex flex-col gap-2">
                  {col.links.map((l) => {
                    const cls = "font-sans text-[14px] text-white/75 hover:text-[#E9E4A6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9E4A6] rounded";
                    return (
                      <li key={l.label}>
                        {l.to.startsWith("http") ? (
                          <a href={l.to} target="_blank" rel="noopener noreferrer" className={cls}>{l.label}</a>
                        ) : (
                          <Link to={l.to} target={location.pathname === "/" && l.to === "/z-tiles" ? "_blank" : undefined} rel={location.pathname === "/" && l.to === "/z-tiles" ? "noopener" : undefined} className={cls}>{l.label}</Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {/* Socials */}
          <div className="grid gap-4 border-t border-white/15 pt-5 lg:col-span-2">
            <p className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-white/50">
              Find me
            </p>
            <div className="grid flex-1 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {["LinkedIn", "YouTube", "Instagram", NEWSLETTER_NAME, "Book a Call"].map(group => (
                <div key={group}>
                  <p className="mb-2 text-xs font-bold text-white/60">{group}</p>
                  <ul className="space-y-2">
                    {FOOTER_SOCIALS.filter(item => item.group === group).map(({ label, href, Icon }) => (
                      <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white/85 hover:underline">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />{label}
                      </a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-sans text-[12px] text-white/60">
            © 2026 Zain Adtani · Adtani Education Ventures LLC · DFW, Texas
          </p>
          <p className="font-sans text-[12px] text-white/60">
            Licensed Financial Professional · NPN 20207668
          </p>
        </div>
      </div>
    </footer>
  );
}
