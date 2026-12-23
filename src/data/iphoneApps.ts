/** Live App Store apps from Adtani Education Ventures LLC. Keep this list in sync with Apple. */
export type LiveIphoneApp = {
  name: string;
  icon: string;
  sentence: string;
  url: string;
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
    sentence: "The spoiler-free way to follow your NBA teams.",
    url: "https://apps.apple.com/us/app/buzzerblock-no-score-spoilers/id6832104995",
  },
  {
    name: "PathFolk",
    icon: "/images/apps/pathfolk.jpg",
    sentence: "Connect with licensed financial professionals.",
    url: "https://apps.apple.com/us/app/pathfolk-meet-licensed-pros/id6818683420",
  },
  {
    name: "NOMsters: Food Discovery",
    icon: "/images/apps/nomsters.jpg",
    sentence: "See the closest food first, so you can stop scrolling and go eat.",
    url: "https://apps.apple.com/us/app/nomsters-food-discovery/id6815714189",
  },
  {
    name: "NovaLearn",
    icon: "/images/apps/novalearn.jpg",
    sentence: "Quick science lessons.",
    url: "https://apps.apple.com/us/app/novalearn-science-in-minutes/id6814003961",
  },
  {
    name: "Zigest",
    icon: "/images/apps/zigest.jpg",
    sentence: "A short daily digest app.",
    url: "https://apps.apple.com/us/app/zigest-video-digests/id6834177603",
  },
  {
    name: "Before It Rains",
    icon: "/images/apps/before-it-rains.jpg",
    sentence: "Get ready while the sky is clear.",
    url: "https://apps.apple.com/us/app/before-it-rains/id6837459790",
  },
  {
    name: "Adtani Education Ventures",
    icon: "/images/apps/aev.jpg",
    sentence: "Practical AI help for local businesses.",
    url: "https://apps.apple.com/us/app/adtani-education-ventures/id6846188051",
  },
  {
    name: "First Hours",
    icon: "/images/apps/first-hours.jpg",
    sentence: "A family file and first steps for when someone is missing.",
    url: "https://apps.apple.com/us/app/first-hours/id6837812111",
  },
];

export const COMING_SOON_IPHONE_APPS: ComingSoonIphoneApp[] = [
  {
    name: "Captain Dua",
    icon: "/images/apps/captain-dua.jpg",
    hook: "A focus app for kids and families, connected to the Captain Dua book and YouTube series.",
  },
];

export const LIVE_IPHONE_APP_COUNT = LIVE_IPHONE_APPS.length;
