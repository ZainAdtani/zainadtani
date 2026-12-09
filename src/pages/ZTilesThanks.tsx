import { Helmet } from "react-helmet-async";

const DOWNLOAD = "/downloads/Z-Tiles-1.0.zip";
const C = { coral: "#F2585B", teal: "#22B8B0", amber: "#FFB62E", plum: "#8A4FBF", cream: "#FFF7EE" };

const STEPS = [
  "Open your Downloads folder and double-click Z-Tiles-1.0.zip.",
  "Drag Z Tiles into your Applications folder.",
  "Open Z Tiles. A welcome window pops up.",
  "Click Open Settings, then turn on the switch next to Z Tiles. The welcome box turns green.",
  "Drag any window by its top bar. Pick a tile. Done.",
];

const ZTilesThanks = () => {
  return (
    <div className="min-h-screen text-[#0A0F1A]" style={{ background: C.cream }}>
      <Helmet>
        <title>Thank you! Download Z Tiles</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="container mx-auto max-w-2xl px-4 pt-16 pb-8 text-center">
        <img src="/z-tiles/icon.png" alt="Z Tiles app icon" width={96} height={96} className="mx-auto h-24 w-24 drop-shadow-xl" />
        <h1 className="mt-6 text-[40px] md:text-[56px] leading-[1.05]">You're in. Thank you. 🎉</h1>
        <p className="mt-4 text-lg text-[#0A0F1A]/75">Your dollar helped a guy who built an app for his mom. Here's your copy.</p>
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
          <ol className="mt-5 space-y-4">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold text-white"
                  style={{ background: [C.coral, C.teal, C.amber, C.plum, C.coral][i] }}
                >
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed text-[#0A0F1A]/80">{s}</span>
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
