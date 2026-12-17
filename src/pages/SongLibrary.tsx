import { Link } from "react-router-dom";
import { Pause, Play } from "lucide-react";
import { COLLECTIONS, FEATURED, QUEUE, type Collection, type Song } from "@/data/songLibrary";
import { CoverArt } from "@/components/songs/CoverArt";
import { PlayerBar } from "@/components/songs/PlayerBar";
import { useSongPlayer, type PlayerStatus } from "@/components/songs/useSongPlayer";
import "@/styles/song-library.css";

const BADGE = "Made to be used, not just heard.";

const seedOf = (song: Song) => QUEUE.findIndex((s) => s.slug === song.slug);
const colorsOf = (song: Song): Collection["colors"] =>
  COLLECTIONS.find((c) => c.songs.some((s) => s.slug === song.slug))?.colors ?? ["#447BBE", "#DD5013"];

type RowProps = { song: Song; status: PlayerStatus | null; onToggle: (song: Song) => void };

function PlayIcon({ playing, className }: { playing: boolean; className: string }) {
  return playing
    ? <Pause className={`${className} fill-current`} aria-hidden="true" />
    : <Play className={`${className} ml-0.5 fill-current`} aria-hidden="true" />;
}

/** status is null unless this song is the one in the player. */
function TrackRow({ song, status, onToggle }: RowProps) {
  const playing = status === "playing" || status === "loading";
  if (song.soon) {
    return (
      <li>
        <button type="button" disabled aria-label={`${song.title}, coming soon`} className="song-row is-soon">
          <CoverArt colors={colorsOf(song)} seed={seedOf(song)} className="h-14 w-14 rounded-xl" />
          <span className="min-w-0 flex-1 text-left">
            <span className="block font-sans text-[15px] font-bold leading-snug text-white sm:text-[16px]">{song.title}</span>
            <span className="song-blurb line-clamp-2 mt-1 font-sans text-[13px] leading-snug text-white/65">{song.blurb}</span>
          </span>
          <span className="song-soon-tag">Soon</span>
        </button>
      </li>
    );
  }
  return (
    <li>
      <button
        type="button"
        onClick={() => onToggle(song)}
        aria-label={`${playing ? "Pause" : "Play"} ${song.title}, ${song.duration}`}
        aria-current={status ? "true" : undefined}
        className={`song-row song-tap ${status ? "is-current" : ""}`}
      >
        <CoverArt colors={colorsOf(song)} seed={seedOf(song)} className="h-14 w-14 rounded-xl" />
        <span className="min-w-0 flex-1 text-left">
          <span className={`block font-sans text-[15px] font-bold leading-snug sm:text-[16px] ${status ? "text-[#E9E4A6]" : "text-white"}`}>
            {song.title}
          </span>
          <span className="song-blurb line-clamp-2 mt-1 font-sans text-[13px] leading-snug text-white/65">
            {song.blurb}
          </span>
          <span className="mt-1 block font-sans text-[12.5px] tabular-nums text-white/60">
            {status === "unavailable" ? "Coming soon" : song.duration}
          </span>
        </span>
        <span className="song-row-play">
          <PlayIcon playing={playing} className="h-4 w-4" />
        </span>
      </button>
    </li>
  );
}

export default function SongLibrary() {
  const { audioRef, current, status, time, length, toggle, step, seek } = useSongPlayer();
  const statusFor = (song: Song) => (current?.slug === song.slug ? status : null);
  const isPlaying = (song: Song) => ["playing", "loading"].includes(statusFor(song) ?? "");
  const lead = FEATURED[0];

  return (
    <div className="song-page font-sans text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="pt-5 text-[13px] text-white/60">
          <Link to="/resources" className="inline-block py-2 hover:text-[#E9E4A6]">Resources</Link>
          <span className="mx-2" aria-hidden="true">→</span>
          <span className="text-white/85">Song Library</span>
        </nav>

        <header className="grid items-center gap-8 py-8 md:grid-cols-[1fr_300px] md:py-16">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E9E4A6]">
              Original songs by Zain Adtani
            </p>
            <h1 className="mt-3 text-[clamp(3.25rem,13vw,6rem)] leading-[0.95] text-white">Song Library</h1>
            <p className="mt-5 text-[18px] leading-relaxed text-white/80">{BADGE}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => toggle(lead)}
                className="song-hero-play song-tap inline-flex min-h-[60px] items-center gap-3 rounded-full bg-[#DD5013] py-2 pl-2 pr-7 text-[17px] font-bold text-white"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#DD5013]">
                  <PlayIcon playing={isPlaying(lead)} className="h-5 w-5" />
                </span>
                {isPlaying(lead) ? "Pause" : "Play the featured song"}
              </button>
              <p className="text-[13px] text-white/60">{lead.title}</p>
            </div>
          </div>
          <CoverArt colors={["#DD5013", "#447BBE"]} seed={3} className="song-hero-cover hidden aspect-square w-full rounded-3xl md:block" />
        </header>

        <nav aria-label="Collections" className="flex flex-wrap gap-2">
          {COLLECTIONS.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="song-chip">{c.name}</a>
          ))}
        </nav>

        <section aria-labelledby="featured-title" className="pt-10">
          <h2 id="featured-title" className="text-[24px] text-white">Featured</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {FEATURED.map((song) => {
              const playing = isPlaying(song);
              return (
                <li key={song.slug}>
                  <button
                    type="button"
                    onClick={() => toggle(song)}
                    aria-label={`${playing ? "Pause" : "Play"} ${song.title}, ${song.duration}`}
                    className={`song-card song-tap ${statusFor(song) ? "is-current" : ""}`}
                  >
                    <CoverArt colors={colorsOf(song)} seed={seedOf(song)} className="h-24 w-24 rounded-2xl sm:h-28 sm:w-28" />
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block font-display text-[18px] font-extrabold leading-snug text-white">{song.title}</span>
                      <span className="song-blurb line-clamp-2 mt-1 font-sans text-[13px] leading-snug text-white/65">
                        {song.blurb}
                      </span>
                      <span className="mt-2 flex items-center gap-2 text-[13px] tabular-nums text-white/65">
                        <span className="song-row-play"><PlayIcon playing={playing} className="h-4 w-4" /></span>
                        {statusFor(song) === "unavailable" ? "Coming soon" : song.duration}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="pb-14">
          {COLLECTIONS.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-20 pt-12">
              <h2 id={`${c.id}-title`} className="text-[26px] text-white sm:text-[30px]">{c.name}</h2>
              <p className="mt-1 text-[15px] text-white/65">{c.intro}</p>
              <ul className="mt-4 grid gap-3 md:grid-cols-2 md:gap-x-4">
                {c.songs.map((song) => (
                  <TrackRow key={song.slug} song={song} status={statusFor(song)} onToggle={toggle} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <audio ref={audioRef} preload="none" />
      {current && (
        <PlayerBar
          song={current}
          colors={colorsOf(current)}
          seed={seedOf(current)}
          status={status}
          time={time}
          length={length}
          onToggle={() => toggle(current)}
          onStep={step}
          onSeek={seek}
        />
      )}
    </div>
  );
}
