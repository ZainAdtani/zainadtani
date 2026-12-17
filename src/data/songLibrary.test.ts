import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { COLLECTIONS, FEATURED, MISSING, PLAYABLE, QUEUE, audioPath, songSlug } from "./songLibrary.ts";

const root = new URL("../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");

test("the library holds 48 songs in 7 collections, each with its own slug", () => {
  assert.equal(QUEUE.length, 48);
  assert.equal(new Set(QUEUE.map((s) => s.slug)).size, 48);
  assert.deepEqual(COLLECTIONS.map((c) => c.name), [
    "Beats and Beds",
    "Anthems and Brand",
    "Kids and Captain Dua",
    "Raps and Fun Songs",
    "Channel Themes and Beds",
    "Workout and Energy",
    "Desi and Vibe Tests",
  ]);
  assert.deepEqual(COLLECTIONS.map((c) => c.songs.length), [6, 6, 10, 11, 12, 1, 2]);
  const titles = QUEUE.map((s) => s.title);
  assert.ok(titles.includes("Build Then Protect (Anthem)"));
  assert.ok(titles.includes("Build Then Protect (Channel Theme)"));
});

test("a song plays only when its file is on the site, and missing ones are listed", () => {
  const assets = read("ASSETS-NEEDED.md");
  for (const s of QUEUE) {
    const onSite = existsSync(new URL(`public${s.sources[0]}`, root));
    assert.equal(Boolean(s.soon), !onSite, s.title);
    assert.equal(MISSING.has(s.slug), !onSite, s.title);
    if (!onSite) assert.ok(assets.includes(s.slug), `${s.slug} missing from ASSETS-NEEDED.md`);
  }
  assert.equal(PLAYABLE.length, QUEUE.length - MISSING.size);
});

test("every song is wired to /audio/songs/<slug>.mp3 first", () => {
  for (const s of QUEUE) {
    assert.equal(s.sources[0], audioPath(songSlug(s.title)), s.title);
    assert.match(s.duration, /^\d:\d\d$/);
  }
  assert.equal(songSlug("Don't Pay That"), "don-t-pay-that");
  assert.equal(songSlug("Enough Is Enough (Junoon Anthem)"), "enough-is-enough-junoon-anthem");
});

test("the two songs already on the site keep a file that exists", () => {
  assert.deepEqual(FEATURED.map((s) => s.title), ["File Size Flow (KB MB GB Rap)", "Carry It Forward"]);
  for (const s of FEATURED) assert.ok(existsSync(new URL(`public${s.sources[1]}`, root)), s.title);
});

test("the library lives at /music and the old addresses redirect there", () => {
  const app = read("src/App.tsx");
  assert.match(app, /path="\/music" element={<SongLibrary \/>}/);
  assert.match(app, /path="\/resources\/song-library" element={<Navigate to="\/music" replace \/>}/);
  assert.match(app, /path="\/resources\/ai-news-songs" element={<Navigate to="\/music" replace \/>}/);
});

test("the library page keeps to the copy rules", () => {
  const files = ["src/pages/SongLibrary.tsx", "src/data/songLibrary.ts", "src/components/songs/PlayerBar.tsx", "src/components/songs/CoverArt.tsx"];
  const banned = /suno|spotify|apple music|soundcloud|news song|HGI|insurance|chauffeur|driv(e|ing)|—|https?:\/\//i;
  for (const file of files) assert.doesNotMatch(read(file), banned, file);
  assert.match(read("src/pages/SongLibrary.tsx"), /Made to be used, not just heard\./);
});
