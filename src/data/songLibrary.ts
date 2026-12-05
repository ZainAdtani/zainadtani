export type Song = {
  slug: string;
  title: string;
  duration: string;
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

function song(title: string, duration: string, existingFile?: string): Song {
  const slug = songSlug(title);
  return { slug, title, duration, sources: existingFile ? [audioPath(slug), existingFile] : [audioPath(slug)] };
}

const fileSizeFlow = song("File Size Flow KB MB GB Rap", "2:53", "/audio/file-size-flow-rap.mp3");
const carryItForward = song("Carry It Forward", "2:45", "/audio/carry-it-forward.mp3");

export const COLLECTIONS: Collection[] = [
  {
    id: "beats",
    name: "Beats and Beds",
    intro: "Calm instrumentals for when you need to think.",
    colors: ["#447BBE", "#0A0F1A"],
    songs: [
      song("Policy Page Drift", "1:38"),
      song("Focus Flow Lo-Fi", "2:54"),
      song("Signal Not Noise", "3:13"),
      song("Only Speak When Sure", "4:07"),
      song("Gentle Piano Calm", "3:18"),
      song("Midnight Lo-Fi ASMR Bed", "3:22"),
    ],
  },
  {
    id: "anthems",
    name: "Anthems and Brand",
    intro: "The big ones. Turn these up.",
    colors: ["#DD5013", "#0A0F1A"],
    songs: [
      song("Build Then Protect", "2:21"),
      song("Enough Is Enough (Junoon Anthem)", "1:57"),
      song("Enough Is Enough (90 Second Cut)", "1:50"),
      song("The Education Anthem (Hausla)", "1:13"),
      song("Adtani Education Ventures", "2:39"),
      song("We Are Enough", "2:17"),
    ],
  },
  {
    id: "kids",
    name: "Kids and Captain Dua",
    intro: "Bright songs for little ones. Sing along.",
    colors: ["#E9E4A6", "#447BBE"],
    songs: [
      song("Powerful Little Lamb Light", "5:44"),
      song("Powerful Little Light", "3:25"),
      song("I Am Powerful", "3:35"),
      song("Dua Time", "0:42"),
    ],
  },
  {
    id: "raps",
    name: "Raps and Fun Songs",
    intro: "Everyday stuff, with a beat.",
    colors: ["#D97706", "#447BBE"],
    songs: [
      song("Level Up Your Life", "3:47"),
      fileSizeFlow,
      song("Color It In", "2:41"),
      song("Rainy-Day Will", "1:28"),
      song("Don't Pay That", "1:23"),
      song("Fight The Bill", "3:02"),
      song("Robot Chef Manus", "3:02"),
      song("Future Millionaire", "5:30"),
      song("Feeding the Soul", "3:17"),
      song("Shakti Se Bhara Mann", "2:42"),
    ],
  },
  {
    id: "energy",
    name: "Workout and Energy",
    intro: "One more set. Press play.",
    colors: ["#DD5013", "#D97706"],
    songs: [song("Glass Horizon", "2:00")],
  },
];

/** The two songs that were already playable on the site. */
export const FEATURED: Song[] = [fileSizeFlow, carryItForward];

/** Play order for next and previous: each song once. */
export const QUEUE: Song[] = [...COLLECTIONS.flatMap((c) => c.songs), carryItForward];
