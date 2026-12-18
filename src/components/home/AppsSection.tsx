import { Link } from "react-router-dom";
import { PhoneDemo } from "@/components/home/PhoneDemo";
import { NEWSLETTER_NAME } from "@/data/newsletter";
import beforeItRainsIcon from "@/assets/before-it-rains.jpg.asset.json";

const BADGE = "/badges/app-store-badge.svg";

const LIVE = [
  {
    name: "Adtani Education Ventures",
    icon: "/images/apps/aev.png",
    sentence: "Practical AI help for local businesses.",
    url: "https://apps.apple.com/app/id6846188051",
  },
  {
    name: "BuzzerBlock",
    icon: "/images/apps/buzzerblock.jpg",
    sentence: "The spoiler-free way to follow your NBA teams.",
    url: "https://apps.apple.com/us/app/buzzerblock/id6832104995",
  },
  {
    name: "PathFolk",
    icon: "/images/apps/pathfolk.jpg",
    sentence: "Connect with licensed financial professionals.",
    url: "https://apps.apple.com/us/app/pathfolk/id6818683420",
  },
  {
    name: "NOMsters: Food Discovery",
    icon: "/images/apps/nomsters.jpg",
    sentence: "See the closest food first, so you can stop scrolling and go eat.",
    url: "https://apps.apple.com/us/app/nomsters-food-discovery/id6815714189",
  },
  {
    name: "NovaLearn",
    icon: "/images/apps/novalearn.jpg",
    sentence: "Quick science lessons.",
    url: "https://apps.apple.com/app/id6814003961",
  },
  {
    name: "Zigest",
    icon: "/images/apps/zigest.jpg",
    sentence: "A short daily digest app.",
    url: "https://apps.apple.com/app/id6834177603",
  },
  {
    name: "Before It Rains",
    icon: beforeItRainsIcon.url,
    sentence: "Get ready while the sky is clear.",
    url: "https://apps.apple.com/app/id6837459790",
  },
];

const SOON = [
  { name: "StoryPond", icon: "/images/apps/storypond.jpg", hook: "A story app for kids and families." },
];

export function AppsSection() {
  return (
    <section id="apps" aria-labelledby="apps-heading" className="section-y scroll-mt-20">
      <div className="home-shell">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow tone-muted">iPhone and Mac</p>
          <h2 id="apps-heading" className="font-display text-[30px] md:text-[40px] leading-[1.15] tone-heading mt-2">Apps I built.</h2>
          <p className="font-sans text-[16px] leading-relaxed tone-muted mt-3">One Mac app, sold right here. Seven iPhone apps on the App Store. One more on the way.</p>
        </div>

        <div className="surface-card home-pad mt-8 flex flex-col items-center gap-5 text-center md:flex-row md:text-left">
          <img src="/z-tiles/icon.png" alt="Z Tiles app icon" width={88} height={88} loading="lazy" className="h-20 w-20 shrink-0 md:h-[88px] md:w-[88px]" />
          <div className="min-w-0 flex-1">
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6F1E]">New · Mac</p>
            <h3 className="font-display text-[20px] leading-tight text-[#0A0F1A] mt-1">Z Tiles</h3>
            <p className="font-sans text-[15px] leading-relaxed text-[#0A0F1A]/75 mt-2">
              I built it so my mom could stop fighting her windows. Drag a window, drop it on a tile, done. $1, one time.
            </p>
          </div>
          <Link to="/z-tiles" target="_blank" rel="noopener" className="btn-secondary shrink-0">Try it, then get it for $1</Link>
        </div>

        <h3 className="mt-10 text-center font-sans text-[13px] font-semibold uppercase tracking-[0.14em] tone-muted">On the App Store</h3>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 home-grid-gap">
          {LIVE.map((a) => (
            <li key={a.name} className="surface-card home-pad flex flex-col items-center text-center">
              <PhoneDemo icon={a.icon} name={a.name} />
              <h3 className="font-display text-[17px] leading-tight text-[#0A0F1A] mt-4">{a.name}</h3>
              <p className="font-sans text-[14px] leading-relaxed text-[#0A0F1A]/75 mt-2 flex-1">{a.sentence}</p>
              <a href={a.url} target="_blank" rel="noopener noreferrer" aria-label={`Download ${a.name} on the App Store`}
                className="mt-4 inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#447BBE] focus-visible:ring-offset-2">
                <img src={BADGE} alt="Download on the App Store" className="h-10 w-auto" width={120} height={40} loading="lazy" />
              </a>
            </li>
          ))}
          {SOON.map((a) => (
            <li key={a.name} className="surface-card home-pad flex flex-col items-center text-center">
              <img src={a.icon} alt="" width={80} height={80} loading="lazy" onError={(e) => { const i = e.currentTarget; if (i.src.endsWith(".jpg")) i.src = i.src.replace(/\.jpg$/, ".svg"); }} className="w-20 h-20 rounded-[22%]" />
              <h3 className="font-display text-[17px] leading-tight text-[#0A0F1A] mt-4">{a.name}</h3>
              <p className="font-sans text-[14px] leading-relaxed text-[#0A0F1A]/75 mt-2 flex-1">{a.hook}</p>
              <p className="mt-3 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6F1E]">Coming soon</p>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-xl text-center font-sans text-[15px] leading-relaxed tone-muted">
          App news rides in{" "}
          <a
            href="#z-letter"
            className="tone-link font-semibold underline underline-offset-4 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9E4A6]"
          >
            {NEWSLETTER_NAME}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
