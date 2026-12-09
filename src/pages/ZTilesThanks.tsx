import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

const DOWNLOAD = "/downloads/Z-Tiles-1.0.zip";
const PAGE = "https://zainadtani.com/z-tiles/thanks";
const C = { coral: "#F2585B", teal: "#22B8B0", amber: "#FFB62E", plum: "#8A4FBF", cream: "#FFF7EE" };
const DOTS = [C.coral, C.teal, C.amber, C.plum, C.coral, C.teal];

const STEPS: { text: string; note?: string }[] = [
  {
    text: "Open your Downloads folder. If you see Z-Tiles-1.0.zip, double-click it. If you already see Z Tiles, skip to step 2.",
  },
  { text: "Drag Z Tiles into your Applications folder." },
  {
    text: "Double-click Z Tiles. Your Mac asks \"Are you sure you want to open it?\" Click Open.",
    note: "Your Mac asks this for every app from the internet. Z Tiles is checked by Apple.",
  },
  {
    text: "A welcome window appears. Click Open Settings. If a box says Z Tiles \"would like to control this computer,\" click Open System Settings.",
    note: "That's the normal wording for any app that moves windows. Z Tiles only moves windows.",
  },
  {
    text: "Turn on the switch next to Z Tiles. Your Mac may ask for your password or fingerprint. The welcome box turns green.",
  },
  { text: "Drag any window by its top bar and drop it on a tile. Done." },
];

/** Phones and tablets can't run Z Tiles. iPads report "Macintosh" but have touch. */
function useIsMac() {
  const [isMac, setIsMac] = useState(true);
  useEffect(() => {
    setIsMac(/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints <= 1);
  }, []);
  return isMac;
}

const ZTilesThanks = () => {
  const isMac = useIsMac();
  const [copied, setCopied] = useState(false);
  const mailto = `mailto:?subject=${encodeURIComponent("My Z Tiles download")}&body=${encodeURIComponent(
    `Open this on your Mac to download Z Tiles:\n${PAGE}`,
  )}`;

  return (
    <div className="min-h-screen text-[#0A0F1A]" style={{ background: C.cream }}>
      <Helmet>
        <title>Thank you! Download Z Tiles</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="container mx-auto max-w-2xl px-4 pt-16 pb-8 text-center">
        <img src="/z-tiles/icon.png" alt="Z Tiles app icon" width={96} height={96} className="mx-auto h-24 w-24 drop-shadow-xl" />
        <h1 className="mt-6 text-[40px] md:text-[56px] leading-[1.05]">You're in. Thank you.</h1>
        <p className="mt-4 text-lg text-[#0A0F1A]/75">Your dollar helped a guy who built an app for his mom. Here's your copy.</p>

        {!isMac && (
          <div className="mx-auto mt-8 max-w-md rounded-2xl border-2 bg-white p-5 text-left" style={{ borderColor: C.amber }}>
            <p className="font-bold">You're on a phone or tablet.</p>
            <p className="mt-1 text-[#0A0F1A]/75">
              Z Tiles runs on a Mac. Send this page to yourself, then open it on your Mac to download.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={mailto} className="rounded-full px-5 py-2.5 font-semibold text-white" style={{ background: C.coral }}>
                Email me this link
              </a>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(PAGE).then(() => setCopied(true));
                }}
                className="rounded-full border border-black/15 px-5 py-2.5 font-semibold"
              >
                {copied ? "Copied!" : "Copy link"}
              </button>
            </div>
          </div>
        )}

        <a
          href={DOWNLOAD}
          download
          className="mt-8 inline-flex items-center justify-center rounded-full px-9 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-[1.03]"
          style={{ background: `linear-gradient(90deg, ${C.amber}, ${C.coral} 45%, ${C.plum})` }}
        >
          Download Z Tiles
        </a>
        <p className="mt-3 text-sm text-[#0A0F1A]/55">Version 1.0 · 2 MB · macOS 14 or newer</p>
      </section>

      <section className="container mx-auto max-w-xl px-4 py-8">
        <div className="rounded-3xl bg-white p-7 md:p-9 shadow-lg">
          <h2 className="text-2xl">Set it up in 2 minutes</h2>
          <ol className="mt-5 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.text} className="flex gap-4">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold text-white"
                  style={{ background: DOTS[i] }}
                >
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed text-[#0A0F1A]/80">
                  {s.text}
                  {s.note && <span className="mt-1 block text-sm text-[#0A0F1A]/55">{s.note}</span>}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-[#0A0F1A]/60">
            Tip: Z Tiles lives in the menu bar at the top right of your screen. Look for the Z.
          </p>
        </div>
        <p className="mt-6 text-center text-[#0A0F1A]/65">
          Stuck?{" "}
          <a href="mailto:zkadtani@gmail.com?subject=Z%20Tiles%20help" className="underline underline-offset-2">
            Email me
          </a>{" "}
          and I'll help you myself.
        </p>
      </section>

      <section className="container mx-auto max-w-xl px-4 py-10">
        <div className="grid gap-4 sm:grid-cols-2">
          <a href="https://the-z-letter.beehiiv.com/subscribe" className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg">The Z Letter</h3>
            <p className="mt-1 text-sm text-[#0A0F1A]/65">Hear first when Z Tiles gets new tricks. Plus the tools I'm building next.</p>
          </a>
          <a href="https://calendly.com/zkadtani" className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg">Want a tool like this for your business?</h3>
            <p className="mt-1 text-sm text-[#0A0F1A]/65">I build small AI tools that save hours. Book a free call.</p>
          </a>
        </div>
        <p className="mt-10 text-center text-sm text-[#0A0F1A]/55">
          <a href="/" className="underline underline-offset-2">zainadtani.com</a>
        </p>
      </section>
    </div>
  );
};

export default ZTilesThanks;
