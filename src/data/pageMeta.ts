import { LIFE_NOTES, parseNoteNumber } from "./lifeNotes.ts";

export const SITE_ORIGIN = "https://zainadtani.com";
export const OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

export type PageMeta = { title: string; description: string; noindex?: boolean };

/**
 * The one source for each page's search title and description.
 * Titles stay 50 to 60 characters and descriptions 150 to 160; pageMeta.test.ts checks both.
 */
export const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "Financial Education and AI Consulting | Zain Adtani",
    description:
      "Plain financial education for families, free tools and resources, books, and AI consulting that helps local businesses save time and catch missed calls.",
  },
  "/about": {
    title: "About Zain Adtani, Licensed Financial Professional",
    description:
      "See what Zain Adtani does: financial education for families, AI consulting for local businesses, and books. Find his credentials and ways to get in touch.",
  },
  "/services": {
    title: "Local Business Help: Google, Reviews, Calls | Zain Adtani",
    description:
      "Simple monthly help for local businesses: show up on Google, get more real reviews, and stop losing calls. Start with a free checkup or a free 30-minute call.",
  },
  "/ai-checkup": {
    title: "Free AI Checkup for Your Local Business | Zain Adtani",
    description:
      "Get a free report card for your business. See how your website, Google reviews, social pages, and AI search look, and the one thing worth fixing first.",
  },
  "/connect": {
    title: "Connect With Zain Adtani: Family Protection and Income",
    description:
      "Talk with Zain Adtani about protecting your family with life insurance, wills, and trusts, or about a second income opportunity in financial education.",
  },
  "/books": {
    title: "Book Portal: My Books and Reading List | Zain Adtani",
    description:
      "Browse the books Zain Adtani wrote and his full reading list, with notes, ratings, and recommendations across business, technology, and personal growth.",
  },
  "/family-protection-gap": {
    title: "The Family Protection Gap: Free Guide | Zain Adtani",
    description:
      "A plain-language guide that helps families see the gap between job benefits, savings, retirement accounts, and real protection. Download the free PDF.",
  },
  "/resources": {
    title: "Free Resources: Tools, Quizzes, and Guides | Zain Adtani",
    description:
      "A running list of free tools, quizzes, guides, and prompt libraries for families and local business owners, plus other helpful finds from around the web.",
  },
  "/missed-call-calculator": {
    title: "Free Missed Call Cost Calculator for Owners | Zain Adtani",
    description:
      "Move the sliders and see what missed calls may cost your business each month and each year. Free to use, takes two minutes, and no email is needed to see it.",
  },
  "/owner-stress-test": {
    title: "Owner Stress Test for Local Business Owners | Zain Adtani",
    description:
      "If you stopped working tomorrow, what breaks first? A free two minute test for local business owners that grades your missed call leak and safety net.",
  },
  "/investing": {
    title: "Simple Long-Term Investing Philosophy | Zain Adtani",
    description:
      "A plain-English investing philosophy built on simple, steady steps to grow money over decades, without the noise, hype, or stock tips. Education only.",
  },
  "/tools": {
    title: "Tools: Software and AI Apps I Use Daily | Zain Adtani",
    description:
      "A categorized list of the software, AI tools, and apps Zain Adtani uses every day for building, writing, designing, automating, and running a business.",
  },
  "/projects": {
    title: "Fun Projects: Notion Builds and AI Songs | Zain Adtani",
    description:
      "A collection of fun side projects by Zain Adtani, including a Notion Pokédex, a Harry Potter timeline, AI songs, and other creative experiments to explore.",
  },
  "/projects/ai-songs": {
    title: "AI Songs: Fun Study Music Made With AI | Zain Adtani",
    description:
      "Fun study music made with AI to help you remember tricky topics. Press play, listen along, and pick up ideas through simple songs you can replay anytime.",
  },
  "/lab": {
    title: "The Lab: Side Projects Built Just for Fun | Zain Adtani",
    description:
      "Pokémon, Harry Potter, and other side projects Zain Adtani built for fun in Notion. Not everything has to make money, so take a look around and explore.",
  },
  "/pokedex": {
    title: "Notion Pokédex: All 151 Original Pokémon | Zain Adtani",
    description:
      "Browse all 151 original Pokémon in a Pokédex built in Notion. A fun side project from Zain Adtani that is free to open, explore, and enjoy at your own pace.",
  },
  "/harry-potter": {
    title: "Harry Potter World: Seven Books, One Journey | Zain Adtani",
    description:
      "Seven books, one journey, and every moment that mattered. A fan timeline of the Harry Potter series, built for fun by Zain Adtani and free to explore.",
  },
  "/digital-products": {
    title: "Digital Product HQ: Guides and Simple Tools | Zain Adtani",
    description:
      "Guides and simple tools from Zain Adtani, including AI prompt packs, budget worksheets, and family protection planners, sold through his Gumroad store.",
  },
  "/ai-prompts": {
    title: "AI Prompt Library for ChatGPT and Claude | Zain Adtani",
    description:
      "A curated library of AI prompts for ChatGPT, Claude, and Gemini. Searchable, tagged, and built for real work across writing, business, and everyday learning.",
  },
  "/prompts": {
    title: "12 Free AI Starter Prompts You Can Use Today | Zain Adtani",
    description:
      "12 free AI starter prompts you can steal and use today. No signup required. Copy a prompt, paste it into your AI tool, and get better answers right away.",
  },
  "/lifenotes": {
    title: "Life Notes: 15 Short Lines to Live By | Zain Adtani",
    description:
      "Fifteen short Life Notes from Zain Adtani. One new note is featured each day, and each note has its own page that you can open, copy, and share freely.",
  },
  "/resources/label-iq": {
    title: "Label IQ: Read Any Food Label in 10 Seconds | Zain Adtani",
    description:
      "Food brands hide junk behind fancy words. Learn the one simple rule, the serving size trick, and the 4 villains with this free cheat sheet from Zain Adtani.",
  },
  "/resources/life-insurance-calculator": {
    title: "Life Insurance Calculator: How Much Coverage Do You Need?",
    description:
      "Answer 7 quick questions and get a plain-English estimate of how much life insurance your family might need. Free from Zain Adtani, no email required.",
  },
  "/resources/final-expense-estimator": {
    title: "Final Expense Estimator: Burial and Legacy | Zain Adtani",
    description:
      "A free 30-second estimator for burial costs, debts, and legacy. See the full math behind your number with no email needed. Education from Zain Adtani.",
  },
  "/resources/term-vs-whole-life-quiz": {
    title: "Term vs. Whole Life Insurance: Free Quiz | Zain Adtani",
    description:
      "Five questions, sixty seconds. Find the life insurance strategy that fits your real life with this free quiz from Zain Adtani. No email is required to start.",
  },
  "/music": {
    title: "Song Library: Listen to Original Songs | Zain Adtani",
    description:
      "Press play on original songs by Zain Adtani: calm beats, anthems, kids songs, raps, channel themes, and Desi vibes. Every track plays right here on this page.",
  },
  "/roth-ira-game": {
    title: "The Roth IRA Game: See How a Roth IRA Works | Zain Adtani",
    description:
      "A fun 3-minute game that teaches how a Roth IRA works and walks through 7 ETFs. Built for education only, not advice, and free to play from Zain Adtani.",
    noindex: true,
  },
  "/z-tiles": {
    title: "Z Tiles: Snap Your Mac Windows for $1 | Zain Adtani",
    description:
      "Drag any window, drop it on a tile, and it snaps into place. Z Tiles is a small Mac window app. Try it in your browser first, then get it for $1, one time.",
  },
  "/z-tiles/thanks": {
    title: "Z Tiles for Mac Purchase and Download | Zain Adtani",
    description:
      "Download Z Tiles for Mac after checkout. Open your purchase link to confirm your payment, get the app, and follow the simple steps to set it up on your Mac.",
    noindex: true,
  },
  "/buzzerblock-privacy": {
    title: "BuzzerBlock Privacy Policy | Adtani Education Ventures",
    description:
      "BuzzerBlock does not collect, store, or share personal information. Read the full privacy policy for the app from Adtani Education Ventures LLC right here.",
  },
  "/z-tanks-privacy": {
    title: "Z Tanks Privacy Policy | Chrome Extension by Zain Adtani",
    description:
      "Z Tanks collects no personal data. Read how the Chrome extension keeps AI usage readings only in your own browser and sends nothing to any server, ever.",
  },
  "/z-tanks-app-privacy": {
    title: "Z Tanks App Privacy Policy | iPhone and iPad Usage Tracker",
    description:
      "Z Tanks for iPhone and iPad keeps your tanks, reminders and widget numbers only on your device. No account, no ads, no tracking, and nothing is sent to us.",
  },
  "/akhado-sathi-privacy": {
    title: "Akhado Sathi Privacy Policy | Daily Reading App for iPhone",
    description:
      "Akhado Sathi has no account, no ads, no purchases and no tracking. Your place, saved verses and progress stay on your iPhone and are never sent to us.",
  },
  "/akhado-sathi-support": {
    title: "Akhado Sathi Support | Help With the Daily Reading App",
    description:
      "Get help with the Akhado Sathi iPhone app. Email us about a verse that looks wrong, text size, Roman letters or your reading progress, and we will answer.",
  },
  "/privacy": {
    title: "App Privacy Policy | Adtani Education Ventures LLC",
    description:
      "Read the privacy policy for the Adtani Education Ventures app, including data collection, external links, children, policy changes, and how to contact us.",
  },
  "/support": {
    title: "App Support and Contact | Adtani Education Ventures LLC",
    description:
      "Get help with any of our iPhone apps, a service, or a booking. Email us, book a free call, or see the full list of apps. We reply within 1 business day.",
  },
  "/playground": {
    title: "The Playground: Scroll Animation Ideas | Zain Adtani",
    description:
      "New ideas get tried here first. Explore three scroll animations about learning, planning, building, reviews, and missed calls. Winners graduate to real pages.",
  },
};

const NOTE_EXTRAS = [
  " A new note is featured every day.",
  " Read it, copy it, and share it.",
  " Each note has its own page.",
  " Free to read.",
  " Short and plain.",
];

/** Each Life Note gets its own title and a description padded to search length with whole sentences. */
export function lifeNoteMeta(number: number): PageMeta {
  const base = `Life Note ${number}: "${LIFE_NOTES[number - 1]}" One of ${LIFE_NOTES.length} short Life Notes from Zain Adtani.`;
  let best = base;
  for (let mask = 0; mask < 1 << NOTE_EXTRAS.length; mask++) {
    const text = base + NOTE_EXTRAS.filter((_, i) => mask & (1 << i)).join("");
    if (text.length <= 160 && text.length > best.length) best = text;
  }
  return {
    title: `Life Note ${number} of ${LIFE_NOTES.length}: A Short Idea to Live By | Zain Adtani`,
    description: best,
  };
}

/** Canonical address for a path on the live domain. */
export function canonicalFor(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return path === "/" || path === "" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

export function metaForPath(pathname: string): PageMeta | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path.startsWith("/lifenotes/")) {
    const number = parseNoteNumber(path.slice("/lifenotes/".length));
    return number ? lifeNoteMeta(number) : undefined;
  }
  return PAGE_META[path];
}

/**
 * Pages that get their own copy of index.html at build time, so link previews
 * (iMessage, LinkedIn, Facebook) show the right title and picture without running the app.
 */
export const SHARE_PAGES: Record<string, { image: string; imageAlt: string }> = {
  "/z-tiles": { image: `${SITE_ORIGIN}/z-tiles/og.jpg`, imageAlt: "Z Tiles for Mac. Snap your windows. $1, forever." },
};
