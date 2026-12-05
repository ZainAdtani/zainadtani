import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { COLLECTIONS, FEATURED, QUEUE, audioPath, songSlug } from "./songLibrary.ts";

const root = new URL("../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");

test("the library holds 28 songs, each with its own slug", () => {
  assert.equal(QUEUE.length, 28);
  assert.equal(new Set(QUEUE.map((s) => s.slug)).size, 28);
  assert.deepEqual(COLLECTIONS.map((c) => c.songs.length), [6, 6, 4, 10, 1]);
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
  assert.deepEqual(FEATURED.map((s) => s.title), ["File Size Flow KB MB GB Rap", "Carry It Forward"]);
  for (const s of FEATURED) assert.ok(existsSync(new URL(`public${s.sources[1]}`, root)), s.title);
});

test("the old address redirects to the library", () => {
  const app = read("src/App.tsx");
  assert.match(app, /path="\/resources\/song-library" element={<SongLibrary \/>}/);
  assert.match(app, /path="\/resources\/ai-news-songs" element={<Navigate to="\/resources\/song-library" replace \/>}/);
});

test("the library page keeps to the copy rules", () => {
  const files = ["src/pages/SongLibrary.tsx", "src/data/songLibrary.ts", "src/components/songs/PlayerBar.tsx", "src/components/songs/CoverArt.tsx"];
  const banned = /suno|spotify|apple music|soundcloud|news song|HGI|insurance|chauffeur|driv(e|ing)|—|https?:\/\//i;
  for (const file of files) assert.doesNotMatch(read(file), banned, file);
  assert.match(read("src/pages/SongLibrary.tsx"), /Made to be used, not just heard\./);
});
