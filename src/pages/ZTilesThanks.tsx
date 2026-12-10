import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SiteDefaults } from "@/components/SiteDefaults";
import { PAY_LINKS } from "@/data/payLinks";

function downloadBrowserId() {
  const key = "z-tiles-download-browser";
  let id = window.localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    window.localStorage.setItem(key, id);
  }
  return id;
}
const HELP = "mailto:zkadtani@gmail.com?subject=Z%20Tiles%20help";
const C = { coral: "#F2585B", teal: "#22B8B0", amber: "#FFB62E", plum: "#8A4FBF", cream: "#FFF7EE" };
const DOTS = [C.coral, C.teal, C.amber, C.plum, C.coral, C.teal];
const BUTTON_CLASS = "mt-8 inline-flex items-center justify-center rounded-full px-9 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-[1.03]";
const BUTTON_STYLE = { background: `linear-gradient(90deg, ${C.amber}, ${C.coral} 45%, ${C.plum})` };

const STEPS: { text: string; note?: string }[] = [
  {
    text: "Open your Downloads folder and double-click Z-Tiles-1.1.0.dmg. A window opens showing Z Tiles, an arrow, and your Applications folder.",
  },
  {
    text: "Drag Z Tiles onto the Applications folder, following the arrow.",
    note: "Note: That copies Z Tiles into your Mac. It takes a second.",
  },
  {
    text: "Close that window. Then eject the installer: in the Finder sidebar, click the eject button next to Z Tiles.",
    note: "Note: Don't see it? Skip this step. It goes away by itself when you restart.",
  },
  {
    text: "Open your Applications folder and double-click Z Tiles. If your Mac asks \"Are you sure you want to open it?\", click Open.",
    note: "Note: Don't see Applications? Click Go in the menu bar, then Applications. Your Mac asks this one time for any app from the internet. Z Tiles is checked by Apple.",
  },
  {
    text: "A welcome window appears. Click Open Settings. If a box says Z Tiles \"would like to control this computer,\" click Open System Settings.",
    note: "Note: That's the normal wording for any app that moves windows. Z Tiles only moves windows.",
  },
  {
    text: "Turn on the switch next to Z Tiles. Your Mac may ask for your password or fingerprint. The welcome box turns green.",
  },
  { text: "Drag any window by its top bar and drop it on a tile. Done. Z Tiles starts by itself every time your Mac turns on." },
];

/** Phones and tablets can't run Z Tiles. iPads report "Macintosh" but have touch. */
function useIsMac() {
  const [isMac, setIsMac] = useState(true);
  useEffect(() => {
    setIsMac(/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints <= 1);
  }, []);
  return isMac;
}

function ZTilesDownload({ sessionId }: { sessionId: string | null }) {
  const isMac = useIsMac();
  const [copied, setCopied] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>();

  useEffect(() => {
    if (!sessionId) return;
    const controller = new AbortController();

    void import("@/integrations/supabase/client")
      .then(({ supabase }) => supabase.functions.invoke<{ downloadUrl?: string }>("z-tiles-download", {
        body: { sessionId, browserId: downloadBrowserId() },
        signal: controller.signal,
      }))
      .then(({ data, error }) => {
        if (controller.signal.aborted) return;
        setDownloadUrl(!error && typeof data?.downloadUrl === "string" ? data.downloadUrl : null);
      })
      .catch(() => {
        if (!controller.signal.aborted) setDownloadUrl(null);
      });

    return () => controller.abort();
  }, [sessionId]);

  const checking = Boolean(sessionId) && downloadUrl === undefined;
  const mailto = `mailto:?subject=${encodeURIComponent("My Z Tiles download")}&body=${encodeURIComponent(
    `Open this on your Mac within an hour to download Z Tiles:\n${downloadUrl ?? ""}`,
  )}`;

  return (
    <div className="min-h-screen text-[#0A0F1A]" style={{ background: C.cream }}>
      <section className="container mx-auto max-w-2xl px-4 pt-16 pb-8 text-center">
        <img src="/z-tiles/icon.png" alt="Z Tiles app icon" width={96} height={96} className="mx-auto h-24 w-24 drop-shadow-xl" />
        {checking ? (
          <>
            <h1 className="mt-6 text-[40px] md:text-[56px] leading-[1.05]">Checking your purchase</h1>
            <p role="status" className="mt-4 text-lg text-[#0A0F1A]/75">This usually takes a moment.</p>
          </>
        ) : !downloadUrl ? (
          <>
            <h1 className="mt-6 text-[40px] md:text-[56px] leading-[1.05]">We couldn’t open your download</h1>
            <p className="mt-4 text-lg text-[#0A0F1A]/75">
              {sessionId ? "We couldn’t confirm your Z Tiles purchase from this link." : "This page needs the link from your Z Tiles purchase."}
            </p>
            <a href={PAY_LINKS["z-tiles"]} target="_blank" rel="noreferrer" className={BUTTON_CLASS} style={BUTTON_STYLE}>
              Buy Z Tiles for $1
            </a>
            <p className="mt-4 text-[#0A0F1A]/75">
              Already paid? Use the link in your email receipt or{" "}
              <a href={HELP} className="underline underline-offset-2">contact Zain</a>.
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-6 text-[40px] md:text-[56px] leading-[1.05]">You're in. Thank you.</h1>
            <p className="mt-4 text-lg text-[#0A0F1A]/75">Your purchase is confirmed. Here’s your copy of Z Tiles.</p>

            {!isMac && (
              <div className="mx-auto mt-8 max-w-md rounded-2xl border-2 bg-white p-5 text-left" style={{ borderColor: C.amber }}>
                <p className="font-bold">You're on a phone or tablet.</p>
                <p className="mt-1 text-[#0A0F1A]/75">
                  Z Tiles runs on a Mac. Send yourself the download link and open it on your Mac within an hour.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={mailto} className="rounded-full px-5 py-2.5 font-semibold text-white" style={{ background: C.coral }}>
                    Email me this link
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(downloadUrl).then(() => setCopied(true)).catch(() => {});
                    }}
                    className="rounded-full border border-black/15 px-5 py-2.5 font-semibold"
                  >
                    {copied ? "Copied!" : "Copy link"}
                  </button>
                </div>
              </div>
            )}

            <a
              href={downloadUrl}
              download
              referrerPolicy="no-referrer"
              className={BUTTON_CLASS}
              style={BUTTON_STYLE}
            >
              Download Z Tiles
            </a>
            <p className="mt-3 text-sm text-[#0A0F1A]/55">Version 1.1.0 · 4.9 MB · macOS 14 or newer</p>
          </>
        )}
      </section>

      {downloadUrl && (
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
              Opened Z Tiles right from the installer window? No problem. It asks to move itself into Applications. Click Move to Applications and it opens again from there.
            </p>
            <p className="mt-2 text-sm text-[#0A0F1A]/60">
              Free updates forever. When a new version is out, Z Tiles tells you. Click Install Update. That's it.
            </p>
            <p className="mt-2 text-sm text-[#0A0F1A]/60">
              Bought Z Tiles before? Download this one once and drag Z Tiles onto Applications (click Replace if your Mac asks). From then on it updates itself.
            </p>
            <p className="mt-2 text-sm text-[#0A0F1A]/60">
              You can delete the Z-Tiles-1.1.0.dmg file from your Downloads folder now. Z Tiles lives in your Applications folder.
            </p>
            <p className="mt-6 text-sm text-[#0A0F1A]/60">
              Tip: Z Tiles lives in the menu bar at the top right of your screen. Look for the Z.
            </p>
            <p className="mt-2 text-sm text-[#0A0F1A]/60">
              On a busy menu bar, the Z may hide behind the arrow at the top right of your screen. Click the arrow to see it.
            </p>
          </div>
          <p className="mt-6 text-center text-[#0A0F1A]/65">
            Stuck?{" "}
            <a href={HELP} className="underline underline-offset-2">
              Email me
            </a>{" "}
            and I'll help you myself.
          </p>
        </section>
      )}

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
}

const ZTilesThanks = () => {
  const [params] = useSearchParams();
  const [sessionId, ...duplicates] = params.getAll("session_id");
  const checkout = duplicates.length === 0 ? sessionId || null : null;

  return (
    <>
      <SiteDefaults />
      <ZTilesDownload key={checkout} sessionId={checkout} />
    </>
  );
};

export default ZTilesThanks;
