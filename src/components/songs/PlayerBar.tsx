import { useEffect, useRef, type CSSProperties } from "react";
import { Loader2, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import type { Song } from "@/data/songLibrary";
import type { PlayerStatus } from "./useSongPlayer";
import { CoverArt } from "./CoverArt";

type Props = {
  song: Song;
  colors: [string, string];
  seed: number;
  status: PlayerStatus;
  time: number;
  length: number;
  onToggle: () => void;
  onStep: (direction: 1 | -1) => void;
  onSeek: (seconds: number) => void;
};

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

export function PlayerBar({ song, colors, seed, status, time, length, onToggle, onStep, onSeek }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const playing = status === "playing";

  // Make room under the page, and lift the floating buttons, by exactly the bar's height.
  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const apply = () => document.body.style.setProperty("--song-player-h", `${bar.offsetHeight}px`);
    apply();
    document.body.classList.add("has-song-player");
    const observer = new ResizeObserver(apply);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      document.body.classList.remove("has-song-player");
      document.body.style.removeProperty("--song-player-h");
    };
  }, []);

  const skip = "song-tap inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/85 hover:bg-white/10 hover:text-white";

  return (
    <div ref={ref} role="region" aria-label="Music player" className="song-bar">
      <div className="mx-auto flex max-w-4xl items-center gap-2 px-3 pt-2 sm:gap-4 sm:px-6">
        <CoverArt colors={colors} seed={seed} className="hidden h-11 w-11 rounded-lg min-[380px]:block" />
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="truncate font-sans text-[14px] font-bold text-white">{song.title}</p>
          <p className="truncate font-sans text-[12px] text-white/65">
            {status === "unavailable" ? "Audio coming soon" : "Zain Adtani"}
          </p>
        </div>
        <button type="button" className={skip} onClick={() => onStep(-1)} aria-label="Previous song">
          <SkipBack className="h-5 w-5 fill-current" aria-hidden="true" />
        </button>
        <button type="button" className="song-tap inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#DD5013] text-white hover:bg-[#C64710]" onClick={onToggle} aria-label={playing ? "Pause" : "Play"}>
          {status === "loading" ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            : playing ? <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
            : <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />}
        </button>
        <button type="button" className={skip} onClick={() => onStep(1)} aria-label="Next song">
          <SkipForward className="h-5 w-5 fill-current" aria-hidden="true" />
        </button>
      </div>
      <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 font-sans text-[11px] tabular-nums text-white/65 sm:px-6">
        <span className="w-8">{clock(time)}</span>
        <input
          type="range"
          className="song-progress flex-1"
          min={0}
          max={length || 1}
          step={1}
          value={Math.min(time, length || 1)}
          disabled={!length}
          onChange={(e) => onSeek(Number(e.target.value))}
          aria-label="Song progress"
          aria-valuetext={`${clock(time)} of ${length ? clock(length) : song.duration}`}
          style={{ "--done": `${length ? (time / length) * 100 : 0}%` } as CSSProperties}
        />
        <span className="w-8 text-right">{length ? clock(length) : song.duration}</span>
      </div>
    </div>
  );
}
