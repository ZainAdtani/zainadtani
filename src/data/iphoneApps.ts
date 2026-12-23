/** Live App Store apps from Adtani Education Ventures LLC. Keep this list in sync with Apple. */
export type LiveIphoneApp = {
  name: string;
  icon: string;
  sentence: string;
  url: string;
  /** Optional subtle price label shown just above the App Store badge. */
  price?: string;
};

export type ComingSoonIphoneApp = {
  name: string;
  icon: string;
  hook: string;
};

export const LIVE_IPHONE_APPS: LiveIphoneApp[] = [
  {
    name: "BuzzerBlock",
    icon: "/images/apps/buzzerblock.jpg",
    sentence: "See your NBA teams' schedules, countdowns, and standings right on your Home Screen. If you're recording the game, flip Show Scores off and scores stay hidden until you're ready.",
    url: "https://apps.apple.com/us/app/buzzerblock-no-score-spoilers/id6832104995",
  },
  {
    name: "PathFolk",
    icon: "/images/apps/pathfolk.jpg",
    sentence: "Find a licensed financial professional who explains money and protection in plain English. Browse profiles, book a time, and share your background details only if you want to.",
    url: "https://apps.apple.com/us/app/pathfolk-meet-licensed-pros/id6818683420",
  },
  {
    name: "NOMsters: Food Discovery",
    icon: "/images/apps/nomsters.jpg",
    sentence: "Open it and see the closest real restaurants first, with hours, photos, and Google ratings. Filter for drive-thru or open now, then tap once for directions.",
    url: "https://apps.apple.com/us/app/nomsters-food-discovery/id6815714189",
  },
  {
    name: "NovaLearn",
    icon: "/images/apps/novalearn.jpg",
    sentence: "Work through six science investigations, from sky color to Saturn's rings, with diagrams you move yourself. Come back for a daily question that takes about four minutes.",
    url: "https://apps.apple.com/us/app/novalearn-science-in-minutes/id6814003961",
  },
  {
    name: "Zigest",
    icon: "/images/apps/zigest.jpg",
    sentence: "Turn a messy video transcript or pile of notes into a clean five-part digest. Get a one-line summary, the key takeaways, and one action to take today.",
    url: "https://apps.apple.com/us/app/zigest-video-digests/id6834177603",
  },
  {
    name: "Before It Rains",
    icon: "/images/apps/before-it-rains.jpg",
    sentence: "Get your water, food, power, and records ready while things are calm. If trouble hits, open the red \"It's happening now\" guide for your first hour, in English or Spanish.",
    url: "https://apps.apple.com/us/app/before-it-rains/id6837459790",
    price: "$4.99",
  },
  {
    name: "Adtani Education Ventures",
    icon: "/images/apps/aev.jpg",
    sentence: "Run free tools for your local business, like a Missed Call Calculator and a Review Reply Writer, with no sign-up. When you want more help, book a free call.",
    url: "https://apps.apple.com/us/app/adtani-education-ventures/id6846188051",
  },
  {
    name: "First Hours",
    icon: "/images/apps/first-hours.jpg",
    sentence: "Keep a file ready for each family member, with photos, contacts, and routines. If you can't reach someone, it walks you through each step, starting with a call to police.",
    url: "https://apps.apple.com/us/app/first-hours/id6837812111",
    price: "$4.99",
  },
];

export const COMING_SOON_IPHONE_APPS: ComingSoonIphoneApp[] = [
  {
    name: "Captain Dua",
    icon: "/images/apps/captain-dua.jpg",
    hook: "A focus app for kids and families, from the world of the Captain Dua book and YouTube series. Get ready to beat the Forget-Me Monsters together.",
  },
];

export const LIVE_IPHONE_APP_COUNT = LIVE_IPHONE_APPS.length;
