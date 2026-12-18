import { useCallback, useEffect, useRef, useState } from "react";
import { PLAYABLE, type Song } from "@/data/songLibrary";

export type PlayerStatus = "loading" | "playing" | "paused" | "unavailable";

/** One audio element for the whole page, so only one song can ever play. */
export function useSongPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<Song | null>(null);
  const [status, setStatus] = useState<PlayerStatus>("paused");
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  const start = useCallback((audio: HTMLAudioElement) => {
    audio.play().catch((error: DOMException) => {
      // A blocked autoplay leaves the song ready to tap. Load failures are handled by the source error.
      if (error.name === "NotAllowedError") setStatus("paused");
    });
  }, []);

  const load = useCallback((song: Song) => {
    const audio = audioRef.current;
    if (!audio || song.soon) return;
    audio.pause();
    // The browser moves to the next <source> by itself; only the last one failing means no file.
    audio.replaceChildren(
      ...song.sources.map((src, i) => {
        const source = document.createElement("source");
        source.src = src;
        source.type = "audio/mpeg";
        if (i === song.sources.length - 1) {
          source.addEventListener("error", () => {
            if (source.parentNode === audio) setStatus("unavailable");
          });
        }
        return source;
      }),
    );
    setCurrent(song);
    setStatus("loading");
    setTime(0);
    setLength(0);
    audio.load();
    start(audio);
  }, [start]);

  /** Tap on a song: switch to it, or play and pause it if it is already loaded. */
  const toggle = useCallback((song: Song) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (current?.slug !== song.slug || status === "unavailable") load(song);
    else if (audio.paused) start(audio);
    else audio.pause();
  }, [current, status, load, start]);

  const step = useCallback((direction: 1 | -1) => {
    if (!current || PLAYABLE.length === 0) return;
    const at = PLAYABLE.findIndex((s) => s.slug === current.slug);
    load(PLAYABLE[(at + direction + PLAYABLE.length) % PLAYABLE.length]);
  }, [current, load]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = seconds;
    setTime(seconds);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const on: Record<string, () => void> = {
      playing: () => setStatus("playing"),
      waiting: () => setStatus("loading"),
      pause: () => setStatus((s) => (s === "unavailable" || !audio.paused ? s : "paused")),
      timeupdate: () => setTime(audio.currentTime),
      durationchange: () => setLength(Number.isFinite(audio.duration) ? audio.duration : 0),
      ended: () => {
        const at = PLAYABLE.findIndex((s) => s.sources.some((src) => audio.currentSrc.endsWith(src)));
        if (at >= 0 && at < PLAYABLE.length - 1) load(PLAYABLE[at + 1]);
        else setStatus("paused");
      },
    };
    Object.entries(on).forEach(([name, fn]) => audio.addEventListener(name, fn));
    return () => Object.entries(on).forEach(([name, fn]) => audio.removeEventListener(name, fn));
  }, [load]);

  /** Lock screen and headphone buttons. */
  useEffect(() => {
    if (!current || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: current.title, artist: "Zain Adtani" });
    navigator.mediaSession.setActionHandler("previoustrack", () => step(-1));
    navigator.mediaSession.setActionHandler("nexttrack", () => step(1));
    return () => {
      navigator.mediaSession.setActionHandler("previoustrack", null);
      navigator.mediaSession.setActionHandler("nexttrack", null);
    };
  }, [current, step]);

  return { audioRef, current, status, time, length, toggle, step, seek };
}
