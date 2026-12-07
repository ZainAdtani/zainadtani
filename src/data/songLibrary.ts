export type Song = {
  slug: string;
  title: string;
  duration: string;
  blurb?: string;
  /** Tried in order. The first is the /audio/songs/ path; any other is an older file already on the site. */
  sources: string[];
};

export type Collection = {
  id: string;
  name: string;
  intro: string;
  /** Two brand colors for the generated cover tiles. */
  colors: [string, string];
  songs: Song[];
};

/** Title in lowercase, with spaces and punctuation as hyphens. */
export const songSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const audioPath = (slug: string) => `/audio/songs/${slug}.mp3`;

function song(title: string, duration: string, blurb?: string, existingFile?: string): Song {
  const slug = songSlug(title);
  return { slug, title, duration, blurb, sources: existingFile ? [audioPath(slug), existingFile] : [audioPath(slug)] };
}

const fileSizeFlow = song(
  "File Size Flow KB MB GB Rap",
  "2:53",
  "A fun rap that makes file sizes easy to remember.",
  "/audio/file-size-flow-rap.mp3",
);
const carryItForward = song(
  "Carry It Forward",
  "2:45",
  "A song that makes tax carryovers easy to remember.",
  "/audio/carry-it-forward.mp3",
);

export const COLLECTIONS: Collection[] = [
  {
    id: "beats",
    name: "Beats and Beds",
    intro: "Calm instrumentals for when you need to think.",
    colors: ["#447BBE", "#0A0F1A"],
    songs: [
      song("Policy Page Drift", "1:38", "A calm instrumental for reading and thinking."),
      song("Focus Flow Lo-Fi", "2:54", "Soft lo-fi beats to help you settle in and focus."),
      song("Signal Not Noise", "3:13", "A steady instrumental for clearing your head."),
      song("Only Speak When Sure", "4:07", "A slow, quiet instrumental for careful thinking."),
      song("Gentle Piano Calm", "3:18", "Soft piano to slow things down."),
      song("Midnight Lo-Fi ASMR Bed", "3:22", "A gentle late night bed of lo-fi sound."),
    ],
  },
  {
    id: "anthems",
    name: "Anthems and Brand",
    intro: "The big ones. Turn these up.",
    colors: ["#DD5013", "#0A0F1A"],
    songs: [
      song("Build Then Protect", "2:21", "The Build Then Protect channel anthem."),
      song("Enough Is Enough (Junoon Anthem)", "1:57", "The full length anthem. Strong and steady."),
      song("Enough Is Enough (90 Second Cut)", "1:50", "The short 90 second cut of the anthem."),
      song("The Education Anthem (Hausla)", "1:13", "An anthem about learning, courage, and keeping going."),
      song("Adtani Education Ventures", "2:39", "The Adtani Education Ventures anthem."),
      song("We Are Enough", "2:17", "A song to remind you that you are enough."),
    ],
  },
  {
    id: "kids",
    name: "Kids and Captain Dua",
    intro: "Bright songs for little ones. Sing along.",
    colors: ["#E9E4A6", "#447BBE"],
    songs: [
      song("Powerful Little Lamb Light", "5:44", "A gentle sing along about a little lamb and its light."),
      song("Powerful Little Light", "3:25", "A bright sing along about the light inside every child."),
      song("I Am Powerful", "3:35", "A kids song that helps little ones feel strong and capable."),
      song("Dua Time", "0:42", "A short kids song about saying your duas."),
    ],
  },
  {
    id: "raps",
    name: "Raps and Fun Songs",
    intro: "Everyday stuff, with a beat.",
    colors: ["#DD5013", "#447BBE"],
    songs: [
      song("Level Up Your Life", "3:47", "An upbeat rap about growing a little each day."),
      fileSizeFlow,
      song("Color It In", "2:41", "A playful song about adding color to your day."),
      song("Rainy-Day Will", "1:28", "A catchy song about being ready for a rainy day."),
      song("Don't Pay That", "1:23", "A punchy rap about spotting charges you should question."),
      song("Fight The Bill", "3:02", "A rap about standing up to a bill that looks wrong."),
      song("Robot Chef Manus", "3:02", "A silly, fun song about a robot who cooks."),
      song("Future Millionaire", "5:30", "An upbeat song about building toward your goals."),
      song("Feeding the Soul", "3:17", "A warm song about what really fills you up."),
      song("Shakti Se Bhara Mann", "2:42", "A Hindi song about a heart full of strength."),
    ],
  },
  {
    id: "energy",
    name: "Workout and Energy",
    intro: "One more set. Press play.",
    colors: ["#DD5013", "#E9E4A6"],
    songs: [song("Glass Horizon", "2:00", "An energetic track to power your workout.")],
  },
];

/** The two songs that were already playable on the site. */
export const FEATURED: Song[] = [fileSizeFlow, carryItForward];

/** Play order for next and previous: each song once. */
export const QUEUE: Song[] = [...COLLECTIONS.flatMap((c) => c.songs), carryItForward];
