/** Zain's own books, shared by the homepage and /books. */
export type AmazonBook = {
  title: string;
  subtitle?: string;
  blurb: string;
  price: string;
  format: string;
  asin: string;
};

export const AMAZON_BOOKS: AmazonBook[] = [
  {
    title: "The Family Protection Gap",
    blurb:
      "The plain-English guide to the gap between your job benefits, savings, and what your family actually needs.",
    price: "$18.99",
    format: "Paperback",
    asin: "B0H6FJCRJ7",
  },
  {
    title: "ZAP REST: The 5-Minute Daily Journal",
    blurb:
      "Your first step to waking up without anxiety. A 5-minute morning routine that fights anxiety before it starts.",
    price: "$9.99",
    format: "Paperback",
    asin: "B0H51RJL7R",
  },
  {
    title: "Small Actions. Massive Life",
    blurb:
      "One small action a day for a whole year. A 366-day journal for building a massive life.",
    price: "$24.99",
    format: "Hardcover",
    asin: "B0H7YYB72H",
  },
  {
    title: "Think. Drive. Build.",
    subtitle: "Turn Your Commute Into Business Time With an AI Co-Founder for $20 a Month",
    blurb:
      "Most people lose an hour a day just getting where they are going. This book turns that hour into business time, with a simple system for thinking, planning, and building alongside an AI co-founder that costs about $20 a month. The Workbook Edition adds notes pages after every chapter and trackers to keep your numbers honest.",
    price: "$9.99",
    format: "Paperback · Kindle · Hardcover",
    asin: "B0HTKHF68D",
  },
];
