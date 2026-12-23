import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import ZTilesDemo from "@/components/ZTilesDemo";
import { LIVE_IPHONE_APP_COUNT } from "@/data/iphoneApps";

/** Stripe Payment Link for Z Tiles ($1). After payment Stripe sends buyers to /z-tiles/thanks. */
export const ZTILES_CHECKOUT = "https://buy.stripe.com/aFacN5fpEgXGdvdd3va3u0n";

const C = { coral: "#F2585B", teal: "#22B8B0", amber: "#FFB62E", plum: "#8A4FBF", cream: "#FFF7EE", ink: "#0A0F1A" };

function BuyButton({ big = false }: { big?: boolean }) {
  const live = ZTILES_CHECKOUT.length > 0;
  return (
    <a
      href={live ? ZTILES_CHECKOUT : "#buy"}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center justify-center rounded-full font-bold text-white shadow-lg transition-transform hover:scale-[1.03] ${
        big ? "px-9 py-4 text-lg" : "px-7 py-3 text-base"
      }`}
      style={{ background: `linear-gradient(90deg, ${C.amber}, ${C.coral} 45%, ${C.plum})` }}
    >
      {live ? "Get Z Tiles for $1" : "Checkout opens soon"}
    </a>
  );
}

const FEATURES = [
  { color: C.coral, title: "Drag and snap", body: "Drag a window by its top bar. Drop it on a tile. Halves, thirds, top and bottom, full screen, or centered." },
  { color: C.teal, title: "Draw your own spot", body: "Want a size that isn't on the bar? Drag across a grid and the window fills exactly that box." },
  { color: C.plum, title: "The magic button", body: "Z Tiles remembers where each app goes. One click puts every app back in its spot." },
  { color: C.amber, title: "Window pictures", body: "Copy or save a clean picture of any window. No cropping, no desktop clutter." },
];

const FAQ = [
  {
    q: "Is it safe?",
    a: "Yes. Z Tiles is signed with my Apple Developer ID and checked by Apple before you ever open it. No account, no tracking, nothing leaves your Mac.",
  },
  {
    q: "Why does it ask for permission?",
    a: "Your Mac makes every window app ask for \"Accessibility\" before it can move other windows. You turn one switch on, once. The app walks you through it.",
  },
  { q: "Which Macs does it work on?", a: "Any Mac on macOS 14 Sonoma or newer. Apple Silicon and Intel." },
  { q: "How do I get it after I pay?", a: "The download page opens right after checkout. Buying on your phone? That page lets you email the link to yourself, so you can download it on your Mac." },
  { q: "What if I don't like it?", a: "Email me within 30 days and I'll refund your dollar. No questions." },
];

/** Where a Z Tiles visitor can go next on the site. */
const MORE = [
  { title: "AI help for your business", line: "I build simple AI systems for local businesses. Websites, missed calls, busywork.", cta: "See services", to: "/services" },
  { title: "My iPhone apps", line: `${LIVE_IPHONE_APP_COUNT} apps on the App Store, from NBA scores without spoilers to food nearby.`, cta: "See the apps", to: "/#apps" },
  { title: "Free tools", line: "Calculators, checkups, and prompts I made. No sign up needed.", cta: "Browse resources", to: "/resources" },
];

const ZTiles = () => {
  return (
    <div className="min-h-screen text-[#0A0F1A]" style={{ background: C.cream }}>
      <Helmet>
        <title>Z Tiles: Snap Your Mac Windows for $1 | Zain Adtani</title>
        <meta
          name="description"
          content="Drag any window, drop it on a tile, and it snaps into place. Z Tiles is a small Mac window app. Try it in your browser first, then get it for $1, one time."
        />
        <link rel="canonical" href="https://zainadtani.com/z-tiles" />
        <meta property="og:title" content="Z Tiles: Snap your Mac windows. $1 forever." />
        <meta property="og:description" content="Drag any window onto a tile and it snaps into place. Try it in your browser, then get it for $1." />
        <meta property="og:image" content="https://zainadtani.com/z-tiles/og.jpg" />
      </Helmet>

      <header className="container mx-auto max-w-5xl px-4 py-3 flex justify-between items-center font-sans text-sm">
        <Link to="/">Zain Adtani</Link>
        <Link to="/services">Services</Link>
      </header>

      {/* Hero */}
      <section className="container mx-auto max-w-5xl px-4 pt-14 pb-10 md:pt-20 text-center">
        <img src="/z-tiles/icon.png" alt="Z Tiles app icon" width={112} height={112} className="mx-auto h-24 w-24 md:h-28 md:w-28 drop-shadow-xl" />
        <p className="mt-6 text-[12px] font-semibold tracking-[0.2em] uppercase" style={{ color: C.plum }}>
          Z Tiles · for Mac
        </p>
        <h1 className="mt-3 text-[44px] md:text-[72px] leading-[1.02]">Built for my mom.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl text-[#0A0F1A]/75 leading-relaxed">
          Drag any window. Drop it on a tile. It snaps into place. That's Z Tiles.
          <br className="hidden md:block" /> <strong className="text-[#0A0F1A]">$1, forever.</strong>
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <BuyButton big />
          <a href="#try" className="px-6 py-3 font-semibold text-[#0A0F1A]/80 underline underline-offset-4 hover:text-[#0A0F1A]">
            Try it first ↓
          </a>
        </div>
        <p className="mt-4 text-sm text-[#0A0F1A]/55">No subscription. No account. Checked by Apple.</p>
        <p className="mt-1 text-sm text-[#0A0F1A]/55 md:hidden">On your phone? Buy here, download on your Mac later.</p>
      </section>

      {/* Live demo */}
      <section id="try" className="container mx-auto max-w-4xl px-4 py-10 scroll-mt-6">
        <h2 className="text-center text-3xl md:text-4xl">Try it right here.</h2>
        <p className="mt-2 mb-6 text-center text-[#0A0F1A]/65">This is the real thing, shrunk into your browser.</p>
        <ZTilesDemo />
      </section>

      {/* Story */}
      <section className="container mx-auto max-w-2xl px-4 py-14">
        <h2 className="text-3xl md:text-4xl">Why $1?</h2>
        <div className="mt-5 space-y-4 text-lg leading-[1.75] text-[#0A0F1A]/80">
          <p>I pay every month for a window app I use all day. My mom and my wife wanted it too. Neither of them wanted another subscription.</p>
          <p>So I built my own. Same idea, my own design, one dollar.</p>
          <p>The first two copies are for my mom and my wife. The rest are for anyone who's tired of hunting for windows.</p>
          <p className="font-semibold text-[#0A0F1A]">One dollar. Yours forever. That's the whole deal.</p>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto max-w-5xl px-4 py-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="h-2 w-12 rounded-full" style={{ background: f.color }} />
              <h3 className="mt-4 text-xl">{f.title}</h3>
              <p className="mt-2 text-[#0A0F1A]/70 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-[#0A0F1A]/60">
          Don't like dragging? Click the Z in your menu bar and pick a spot from there.
        </p>
      </section>

      {/* Price */}
      <section id="buy" className="container mx-auto max-w-xl px-4 py-14 scroll-mt-6">
        <div className="rounded-3xl bg-white p-8 md:p-10 text-center shadow-xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase" style={{ color: C.coral }}>
            One time
          </p>
          <p className="mt-2 text-7xl font-extrabold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            $1
          </p>
          <p className="mt-4 text-sm text-[#0A0F1A]/80">Every future update included, forever.</p>
          <ul className="mx-auto mt-6 max-w-xs space-y-2 text-left text-[#0A0F1A]/80">
            {[
              "Every Mac in your house",
              "Free updates",
              "No subscription, no account",
              "macOS 14 Sonoma or newer",
              "Signed and checked by Apple",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span style={{ color: C.teal }}>✓</span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <BuyButton big />
          </div>
          <p className="mt-4 text-sm text-[#0A0F1A]/55">Coming to the Mac App Store later at $1.99. This page is the best price.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto max-w-2xl px-4 py-10">
        <h2 className="text-3xl md:text-4xl">Questions</h2>
        <div className="mt-6 divide-y divide-black/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none text-lg font-semibold flex justify-between">
                {f.q}
                <span className="text-[#0A0F1A]/40 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-2 text-[#0A0F1A]/70 leading-relaxed">
                {f.a}
                {f.q === "What if I don't like it?" && (
                  <>
                    {" "}
                    <a href="mailto:zkadtani@gmail.com?subject=Z%20Tiles" className="underline underline-offset-2">
                      Email me
                    </a>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* More from Z */}
      <section className="container mx-auto max-w-5xl px-4 pt-6 pb-4">
        <h2 className="text-center text-2xl md:text-3xl">More from the guy who made this</h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {MORE.map((m) => (
            <li key={m.title}>
              <Link
                to={m.to}
                className="block h-full rounded-2xl bg-white/70 p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="font-semibold">{m.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#0A0F1A]/65">{m.line}</p>
                <p className="mt-3 text-sm font-semibold" style={{ color: C.coral }}>{m.cta} →</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer className="container mx-auto max-w-5xl px-4 pt-8 pb-14 text-center text-sm text-[#0A0F1A]/60">
        <p>
          Made by <Link to="/" className="font-semibold underline underline-offset-2">Z</Link>. Built for my mom, shared with you.
        </p>
        <p className="mt-2 space-x-4">
          <a href="https://the-z-letter.beehiiv.com/subscribe" className="underline underline-offset-2">The Z Letter</a>
          <a href="https://calendly.com/zkadtani" className="underline underline-offset-2">Book a call</a>
          <Link to="/" className="underline underline-offset-2">zainadtani.com</Link>
        </p>
      </footer>
    </div>
  );
};

export default ZTiles;
