import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { COMING_SOON_IPHONE_APPS, LIVE_IPHONE_APP_COUNT, LIVE_IPHONE_APPS } from "./iphoneApps.ts";

const root = new URL("../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");

test("seven live iPhone apps are listed with App Store links", () => {
  assert.equal(LIVE_IPHONE_APP_COUNT, 7);
  assert.equal(LIVE_IPHONE_APPS.length, 7);
  const names = LIVE_IPHONE_APPS.map((app) => app.name);
  assert.deepEqual(names, [
    "BuzzerBlock",
    "NOMsters: Food Discovery",
    "NovaLearn",
    "Zigest",
    "Before It Rains",
    "Adtani Education Ventures",
    "First Hours",
  ]);
  for (const app of LIVE_IPHONE_APPS) {
    assert.match(app.url, /^https:\/\/apps\.apple\.com\/us\/app\/.+\/id\d+$/);
  }
  assert.equal(COMING_SOON_IPHONE_APPS.length, 1);
  assert.equal(COMING_SOON_IPHONE_APPS[0].name, "Captain Dua");
  assert.equal(COMING_SOON_IPHONE_APPS[0].icon, "/images/apps/captain-dua.jpg");
});

test("local icons exist for every listed iPhone app", () => {
  for (const app of [...LIVE_IPHONE_APPS, ...COMING_SOON_IPHONE_APPS]) {
    if (app.icon.startsWith("/images/apps/")) {
      assert.ok(existsSync(new URL(`public${app.icon}`, root)), app.icon);
    }
  }
});

test("public app counts say seven and do not keep the old five or six", () => {
  const files = [
    "src/components/home/AppsSection.tsx",
    "src/components/home/StarMap.tsx",
    "src/pages/Index.tsx",
    "src/pages/ZTiles.tsx",
    "supabase/functions/zain-chat/index.ts",
  ];
  for (const file of files) {
    const text = read(file);
    assert.doesNotMatch(text, /Five apps|Six iPhone|Five of my iPhone|Five apps are on the App Store/i, file);
  }
  assert.match(read("src/components/home/AppsSection.tsx"), /LIVE_IPHONE_APP_COUNT/);
  assert.match(read("src/pages/Index.tsx"), /LIVE_IPHONE_APP_COUNT/);
  assert.match(read("src/components/home/StarMap.tsx"), /LIVE_IPHONE_APP_COUNT/);
  assert.match(read("src/pages/ZTiles.tsx"), /LIVE_IPHONE_APP_COUNT/);
  const chat = read("supabase/functions/zain-chat/index.ts");
  for (const name of ["BuzzerBlock", "NOMsters", "NovaLearn", "Zigest", "Before It Rains", "Adtani Education Ventures", "First Hours"]) {
    assert.match(chat, new RegExp(name));
  }
  assert.match(chat, /Captain Dua is on the way/);
  assert.doesNotMatch(chat, /StoryPond/i);
});

test("StoryPond is gone from the site and Captain Dua has no fake App Store link", () => {
  for (const file of [
    "src/data/iphoneApps.ts",
    "src/components/home/AppsSection.tsx",
    "src/pages/Index.tsx",
    "src/pages/Projects.tsx",
    "supabase/functions/zain-chat/index.ts",
    "public/llms.txt",
    "public/sitemap.xml",
  ]) {
    assert.doesNotMatch(read(file), /story ?pond/i, file);
  }
  assert.equal(existsSync(new URL("public/images/apps/storypond.svg", root)), false);
  for (const app of COMING_SOON_IPHONE_APPS) {
    assert.equal("url" in app, false, app.name);
  }
});

test("PathFolk is gone from the site", () => {
  for (const file of [
    "src/data/iphoneApps.ts",
    "src/components/home/AppsSection.tsx",
    "src/components/playground/BuildRoad.tsx",
    "src/pages/Index.tsx",
    "src/pages/Projects.tsx",
    "supabase/functions/zain-chat/index.ts",
    "public/llms.txt",
    "public/sitemap.xml",
  ]) {
    assert.doesNotMatch(read(file), /path ?folk/i, file);
  }
  assert.equal(existsSync(new URL("public/images/apps/pathfolk.jpg", root)), false);
  assert.match(read("public/llms.txt"), /Seven live App Store apps/);
});
