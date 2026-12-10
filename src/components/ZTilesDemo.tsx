import { useCallback, useRef, useState } from "react";
import { Download, Camera, WandSparkles, Pencil, Grip } from "lucide-react";

/**
 * A tiny in-browser copy of Z Tiles. Drag a window by its top bar, the tile
 * bar pops up, drop on a tile and the window snaps there. Same layouts as
 * the real Mac app.
 */

type Frame = { x: number; y: number; w: number; h: number }; // percent of desktop

type Zone = { hit: Frame; frame: Frame; label: string };
type Tile = { zones: Zone[] };

const C = { coral: "#F2585B", teal: "#22B8B0", amber: "#FFB62E", plum: "#8A4FBF", cream: "#FFF7EE", ink: "#3D2945" };
const PALETTE = [C.coral, C.teal, C.amber, C.plum];

const whole = { x: 0, y: 0, w: 100, h: 100 };
const TILES: Tile[] = [
  {
    zones: [
      { hit: { x: 0, y: 0, w: 50, h: 100 }, frame: { x: 0, y: 0, w: 50, h: 100 }, label: "Left Half" },
      { hit: { x: 50, y: 0, w: 50, h: 100 }, frame: { x: 50, y: 0, w: 50, h: 100 }, label: "Right Half" },
    ],
  },
  {
    zones: [
      { hit: { x: 0, y: 0, w: 66.6, h: 100 }, frame: { x: 0, y: 0, w: 66.6, h: 100 }, label: "Left Two Thirds" },
      { hit: { x: 66.6, y: 0, w: 33.4, h: 100 }, frame: { x: 66.6, y: 0, w: 33.4, h: 100 }, label: "Right Third" },
    ],
  },
  {
    zones: [
      { hit: { x: 0, y: 0, w: 100, h: 60 }, frame: { x: 0, y: 0, w: 100, h: 60 }, label: "Top" },
      { hit: { x: 0, y: 60, w: 100, h: 40 }, frame: { x: 0, y: 60, w: 100, h: 40 }, label: "Bottom" },
    ],
  },
  { zones: [{ hit: whole, frame: whole, label: "Full Screen" }] },
  { zones: [{ hit: whole, frame: { x: 10, y: 8, w: 80, h: 84 }, label: "Big, Centered" }] },
  { zones: [{ hit: whole, frame: { x: 25, y: 20, w: 50, h: 60 }, label: "Small, Centered" }] },
];

type Win = { id: string; title: string; tint: string; frame: Frame };

const START: Win[] = [
  { id: "notes", title: "Notes", tint: C.amber, frame: { x: 6, y: 10, w: 42, h: 62 } },
  { id: "web", title: "Browser", tint: C.teal, frame: { x: 40, y: 26, w: 52, h: 64 } },
];

const pct = (f: Frame) => ({ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%`, height: `${f.h}%` });

export default function ZTilesDemo() {
  const desk = useRef<HTMLDivElement>(null);
  const [wins, setWins] = useState<Win[]>(START);
  const [dragging, setDragging] = useState<string | null>(null);
  const [hover, setHover] = useState<{ t: number; z: number } | null>(null);
  const [snaps, setSnaps] = useState(0);
  const grab = useRef<{ id: string; dx: number; dy: number; pointerId: number; target: HTMLElement } | null>(null);

  // The desktop area under the menu-style bar, where windows live (percent).
  const toPct = (cx: number, cy: number) => {
    const r = desk.current?.getBoundingClientRect();
    if (!r || !r.width || !r.height) return null;
    return { x: ((cx - r.left) / r.width) * 100, y: ((cy - r.top) / r.height) * 100 };
  };

  const zoneAt = (cx: number, cy: number) => {
    const el = document.elementsFromPoint(cx, cy).find((e) => (e as HTMLElement).dataset?.zone);
    if (!el) return null;
    const zone = (el as HTMLElement).dataset.zone;
    if (!zone) return null;
    const [t, z] = zone.split("-").map(Number);
    if (!TILES[t]?.zones[z]) return null;
    return { t, z };
  };

  const onDown = (e: React.PointerEvent, id: string) => {
    e.preventDefault();
    const p = toPct(e.clientX, e.clientY);
    const w = wins.find((v) => v.id === id);
    const target = desk.current;
    if (!p || !w || !target || grab.current) return;
    // Capture on the stable desktop, not a window that is reordered to the front.
    target.setPointerCapture(e.pointerId);
    grab.current = { id, dx: p.x - w.frame.x, dy: p.y - w.frame.y, pointerId: e.pointerId, target };
    setWins((ws) => [...ws.filter((v) => v.id !== id), w]); // bring to front
    setDragging(id);
  };

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      // Snapshot the gesture before queuing state: pointerup/Reset may clear the ref
      // before React evaluates this updater.
      const gesture = grab.current;
      if (!gesture || gesture.pointerId !== e.pointerId) return;
      const p = toPct(e.clientX, e.clientY);
      if (!p) return;
      setWins((ws) =>
        ws.map((v) =>
          v.id === gesture.id ? { ...v, frame: { ...v.frame, x: p.x - gesture.dx, y: p.y - gesture.dy } } : v,
        ),
      );
      setHover(zoneAt(e.clientX, e.clientY));
    },
    [],
  );

  const clearDrag = () => {
    const gesture = grab.current;
    grab.current = null;
    if (gesture?.target.hasPointerCapture(gesture.pointerId)) {
      gesture.target.releasePointerCapture(gesture.pointerId);
    }
    setDragging(null);
    setHover(null);
  };

  const onUp = (e: React.PointerEvent) => {
    const gesture = grab.current;
    if (!gesture || gesture.pointerId !== e.pointerId) return;
    const h = zoneAt(e.clientX, e.clientY);
    if (h) {
      const frame = TILES[h.t].zones[h.z].frame;
      setWins((ws) => ws.map((v) => (v.id === gesture.id ? { ...v, frame } : v)));
      setSnaps((n) => n + 1);
    }
    clearDrag();
  };

  const preview = hover ? TILES[hover.t]?.zones[hover.z] : null;

  return (
    <div className="w-full">
      <div
        ref={desk}
        className="relative w-full overflow-hidden rounded-2xl border border-black/10 shadow-xl select-none"
        style={{ aspectRatio: "16 / 10", background: "linear-gradient(135deg,#FFE3D3 0%,#F6D3E6 50%,#E2D6F7 100%)" }}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={clearDrag}
        onLostPointerCapture={clearDrag}
      >
        {/* Landing preview */}
        {preview && (
          <div
            className="absolute rounded-xl border-[3px] transition-all duration-150 pointer-events-none"
            style={{ ...pct(preview.frame), borderColor: C.coral, background: "rgba(242,88,91,0.16)", zIndex: 5 }}
          />
        )}

        {/* Windows */}
        {wins.map((w, i) => (
          <div
            key={w.id}
            className={`absolute flex flex-col overflow-hidden rounded-xl bg-white shadow-2xl ${
              dragging === w.id ? "" : "transition-all duration-300 ease-out"
            }`}
            style={{ ...pct(w.frame), zIndex: 10 + i }}
          >
            <div
              className="flex items-center gap-1.5 px-3 h-7 shrink-0 cursor-grab active:cursor-grabbing"
              style={{ background: "#F4F1EE", touchAction: "none" }}
              onPointerDown={(e) => onDown(e, w.id)}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 text-[11px] font-semibold text-black/60">{w.title}</span>
              <span className="ml-auto text-[10px] text-black/35 hidden sm:inline">drag me</span>
            </div>
            <div className="flex-1 p-3 space-y-2">
              <div className="h-2.5 w-3/4 rounded" style={{ background: w.tint, opacity: 0.55 }} />
              <div className="h-2 w-full rounded bg-black/10" />
              <div className="h-2 w-5/6 rounded bg-black/10" />
              <div className="h-2 w-2/3 rounded bg-black/10" />
            </div>
          </div>
        ))}

        {/* The tile bar, shown while dragging */}
        <div
          className={`absolute left-1/2 top-[3%] -translate-x-1/2 rounded-2xl px-2 pt-2 pb-1 shadow-xl transition-all duration-200 ${
            dragging ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
          style={{ background: C.cream, zIndex: 50, width: "min(92%, 560px)" }}
        >
          <div className="h-1 rounded-full mb-2" style={{ background: `linear-gradient(90deg,${C.amber},${C.coral},${C.plum})` }} />
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5" style={{ color: C.ink }} aria-hidden="true">
              {[Download, Camera, WandSparkles, Pencil, Grip].map((Icon, i) => (
                <Icon key={i} className="h-3 w-3 sm:h-4 sm:w-4" />
              ))}
            </div>
            <div className="grid min-w-0 flex-1 grid-cols-6 gap-1.5 sm:gap-2">
            {TILES.map((tile, ti) => ({ tile, ti })).reverse().map(({ tile, ti }) => (
              <div key={ti} className="relative rounded-lg bg-white shadow-sm" style={{ aspectRatio: "3 / 2" }}>
                <div className="absolute inset-[12%]">
                  {tile.zones.map((z, zi) => {
                    const on = hover?.t === ti && hover?.z === zi;
                    const color = PALETTE[(ti + zi) % PALETTE.length];
                    return (
                      <div
                        key={zi}
                        className="absolute rounded-[3px] transition-opacity"
                        style={{ ...pct(z.frame), background: color, opacity: on ? 1 : 0.32, margin: 1 }}
                      />
                    );
                  })}
                </div>
                {tile.zones.map((z, zi) => (
                  <div key={zi} data-zone={`${ti}-${zi}`} className="absolute" style={pct(z.hit)} />
                ))}
                {hover?.t === ti && <div className="absolute inset-0 rounded-lg ring-2 pointer-events-none" style={{ boxShadow: `0 0 0 2px ${C.coral}` }} />}
              </div>
            ))}
            </div>
          </div>
          <p className="h-5 text-center text-[11px] font-semibold mt-1" style={{ color: C.ink }}>
            {preview ? preview.label : "Drop on a tile"}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm text-[#0A0F1A]/70">
        <span>
          {snaps === 0
            ? "Grab a window by its top bar and drag it."
            : snaps === 1
              ? "That's it. That's the whole app. 🎉"
              : `${snaps} snaps. You get it.`}
        </span>
        <button
          type="button"
          onClick={() => {
            clearDrag();
            setWins(START);
            setSnaps(0);
          }}
          className="underline underline-offset-2 hover:text-[#0A0F1A]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
