import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE_META, canonicalFor, lifeNoteMeta, metaForPath } from "./pageMeta.ts";
import { LIFE_NOTES } from "./lifeNotes.ts";

const root = new URL("../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const all = [
  ...Object.entries(PAGE_META),
  ...LIFE_NOTES.map((_, i) => [`/lifenotes/${i + 1}`, lifeNoteMeta(i + 1)] as const),
];

test("every page title is 50 to 60 characters and every description 150 to 160", () => {
  for (const [path, meta] of all) {
    assert.ok(meta.title.length >= 50 && meta.title.length <= 60, `${path} title is ${meta.title.length}`);
    assert.ok(meta.description.length >= 150 && meta.description.length <= 160, `${path} description is ${meta.description.length}`);
  }
});

test("titles and descriptions are unique", () => {
  assert.equal(new Set(all.map(([, m]) => m.title)).size, all.length);
  assert.equal(new Set(all.map(([, m]) => m.description)).size, all.length);
});

test("public tags carry no biography, no driving, and no retired titles", () => {
  const banned = /driv|chauffeur|limo|eagle scout|engineer|euless|married|born|grew up|HGI|enrolled agent|—/i;
  for (const [path, meta] of all) assert.doesNotMatch(`${meta.title} ${meta.description}`, banned, path);
  for (const file of ["index.html", "public/llms.txt"]) assert.doesNotMatch(read(file), banned, file);
});

test("structured data names the locked title and the three schemas", () => {
  const html = read("index.html");
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1])["@graph"];
  const byType = (t: string) => graph.find((n: { "@type": string }) => n["@type"] === t);
  assert.equal(byType("Person").jobTitle, "Licensed Financial Professional");
  assert.equal(byType("Organization").name, "Adtani Education Ventures LLC");
  assert.equal(byType("ProfilePage").mainEntity["@id"], byType("Person")["@id"]);
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta name="robots" content="index, follow" \/>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/zainadtani\.com\/" \/>/);
  assert.ok(html.includes(`<title>${PAGE_META["/"].title}</title>`));
  assert.ok(html.includes(PAGE_META["/"].description));
});

test("canonical addresses use the live domain and the page's own path", () => {
  assert.equal(canonicalFor("/"), "https://zainadtani.com/");
  assert.equal(canonicalFor("/services/"), "https://zainadtani.com/services");
  assert.equal(metaForPath("/lifenotes/3")?.title, lifeNoteMeta(3).title);
  assert.equal(metaForPath("/lifenotes/99"), undefined);
  assert.equal(metaForPath("/nope"), undefined);
});

test("every indexable page is in the sitemap and hidden pages are not", () => {
  const sitemap = read("public/sitemap.xml");
  for (const [path, meta] of all) {
    const listed = sitemap.includes(`<loc>https://zainadtani.com${path}</loc>`);
    assert.equal(listed, !meta.noindex, path);
  }
  assert.match(read("public/robots.txt"), /Sitemap: https:\/\/zainadtani\.com\/sitemap\.xml/);
});
