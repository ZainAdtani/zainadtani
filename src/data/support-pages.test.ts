import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const extension = read("src/pages/ZTanksPrivacy.tsx");
const app = read("src/pages/ZTanksAppPrivacy.tsx");
const support = read("src/pages/Support.tsx");

test("the Chrome extension policy keeps its wording and the store listing's email", () => {
  for (const line of [
    "Z Tanks collects no personal data.",
    "The extension reads usage numbers from the AI accounts already signed into your own Chrome, and it stores those readings only in your browser local storage on this device.",
    "Z Tanks has no server, sends nothing anywhere, and shares nothing with anyone.",
    "You can clear the stored readings at any time by removing the extension or clearing its site data.",
    "zainadtani@gmail.com",
  ]) assert.ok(extension.includes(line), line);
  assert.match(read("src/App.tsx"), /path="\/z-tanks-privacy"/);
});

test("the app policy covers storage, reminders, widget and tracking", () => {
  for (const word of [/stored only on your iPhone or iPad/, /notifications/, /widget/, /no account/i, /no tracking/]) assert.match(app, word);
  assert.match(read("src/App.tsx"), /path="\/z-tanks-app-privacy"/);
});

test("support lists every live app from the shared list, plus Z Tanks", () => {
  assert.match(support, /LIVE_IPHONE_APPS\.map/);
  assert.match(support, /Z Tanks/);
});

test("app pages use the app support email and no private or off-limits words", () => {
  for (const page of [app, support]) assert.ok(page.includes("za.backup1@gmail.com"));
  for (const page of [extension, app, support, read("src/data/iphoneApps.ts")]) {
    assert.doesNotMatch(page, /\bHGI\b|\bagents?\b|salaam|rolando|zkadtani@|\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}/i);
  }
});

test("the policy pages do not use white text, which vanishes on the light site background", () => {
  for (const page of [extension, app]) assert.doesNotMatch(page, /text-white/);
});
