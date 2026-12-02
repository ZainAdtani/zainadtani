import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import zLetterLogo from "@/assets/z-letter-logo.jpeg";
import { NEWSLETTER_HOST, NEWSLETTER_NAME, NEWSLETTER_RSS_URL, NEWSLETTER_SUBSCRIBE_URL } from "@/data/newsletter";

const LATEST_COUNT = 6;

interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
}

const RSS_URL = NEWSLETTER_RSS_URL;
const SUBSCRIBE_URL = NEWSLETTER_SUBSCRIBE_URL;

const FALLBACK_ITEMS: FeedItem[] = [
  { title: "How I Use AI to Write a Book in 30 Days", link: SUBSCRIBE_URL, pubDate: "" },
  { title: "The 3 AI Tools Every Small Business Needs", link: SUBSCRIBE_URL, pubDate: "" },
  { title: "Why I Quit My 9-5 to Build with AI", link: SUBSCRIBE_URL, pubDate: "" },
];

export function ZLetterFeed() {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(RSS_URL)
      .then((r) => r.text())
      .then((text) => {
        const xml = new DOMParser().parseFromString(text, "text/xml");
        const entries = Array.from(xml.querySelectorAll("item"));
        const parsed = entries.map((el) => ({
          title: el.querySelector("title")?.textContent ?? "",
          link: el.querySelector("link")?.textContent ?? "#",
          pubDate: el.querySelector("pubDate")?.textContent ?? "",
        }));
        const time = (d: string) => { const t = Date.parse(d); return Number.isNaN(t) ? 0 : t; };
        const newest = [...parsed].sort((a, b) => time(b.pubDate) - time(a.pubDate)).slice(0, LATEST_COUNT);
        setItems(newest.length > 0 ? newest : FALLBACK_ITEMS);
      })
      .catch(() => setItems(FALLBACK_ITEMS))
      .finally(() => setLoading(false));
  }, []);

  const shown = items;

  const formatDate = (raw: string) => {
    try {
      return new Date(raw).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return raw;
    }
  };

  return (
    <div className="py-0">
      <div className="home-shell">
        {loading ? (
          <div className="bento-issues">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bubble home-pad space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-3 w-1/4" />
              </div>
            ))}
          </div>
        ) : (
          <Carousel opts={{ align: "start", slidesToScroll: 1, dragFree: false }} className="z-letter-carousel relative px-0 md:px-12" aria-label="Latest Z Letter issues">
            <CarouselContent className="-ml-4">
              {shown.map((item, i) => (
                <CarouselItem key={i} className="basis-[85%] pl-4 sm:basis-1/2 lg:basis-1/3">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card home-pad group flex h-full flex-col"
                  >
                    <img
                      src={zLetterLogo}
                      alt={NEWSLETTER_NAME}
                      className="mb-3 h-12 w-12 rounded-2xl object-cover"
                    />
                    <h3 className="mb-2 font-display text-[18px] text-[#0A0F1A] group-hover:text-[#447BBE]">
                      {item.title}
                    </h3>
                    {item.pubDate && <p className="mb-3 text-xs text-[#0A0F1A]/60">
                      {formatDate(item.pubDate)}
                    </p>}
                    <span className="mt-auto pt-3">
                      <span className="btn-secondary">Read →</span>
                    </span>
                  </a>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 hidden md:inline-flex" />
            <CarouselNext className="right-0 hidden md:inline-flex" />
          </Carousel>
        )}
        <p className="mt-6 text-center">
          <a href={NEWSLETTER_HOST} target="_blank" rel="noopener noreferrer" className="font-sans text-[15px] font-semibold text-[#447BBE] underline underline-offset-4">See all issues</a>
        </p>
      </div>
    </div>
  );
}
