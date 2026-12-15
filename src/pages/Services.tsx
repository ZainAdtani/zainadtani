import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, Check, ClipboardCheck, Globe, Star, Workflow } from "lucide-react";
import { CHECKUP_DELIVERY_BUSINESS_DAYS, PARTNER_CHECKOUT_URL, PARTNER_PLAN, SAMPLE_REPORTS } from "@/data/ai-checkup";
import MissedCallPhone from "@/components/playground/MissedCallPhone";
import ReviewsPhone from "@/components/playground/ReviewsPhone";

const CALENDLY_URL = "https://calendly.com/zkadtani";
const SETUP_CHECKOUT_URL = "https://buy.stripe.com/bJe5kDfpE0YI62L2oRa3u0h";
const PERMIT_CHECKOUT_URL = "https://buy.stripe.com/28E4gz5P4bDmcr92oRa3u0j";

type Offer = {
  id: string;
  icon: typeof Star;
  name: string;
  forWho: string;
  gets: string[];
  price: string;
  cadence: string;
  fine?: string;
  button: { label: string; href: string; external: boolean; main?: boolean };
  more?: { label: string; to: string };
};

/** The three offers a local owner picks from. Prices and checkout links never change here without Z. */
const OFFERS: Offer[] = [
  {
    id: "checkup",
    icon: ClipboardCheck,
    name: "Free AI Checkup",
    forWho: "Any local business owner who wants to know where they stand online.",
    gets: [
      "A report card on your website, Google reviews, social pages, and AI search",
      "Your three biggest gaps, in plain words",
      "What to fix first",
    ],
    price: "Free",
    cadence: "",
    fine: `Sent within ${CHECKUP_DELIVERY_BUSINESS_DAYS} business day. Yours to keep either way.`,
    button: { label: "Get my free checkup", href: "/ai-checkup", external: false },
    more: { label: "See 3 sample report cards", to: "/ai-checkup#samples" },
  },
  {
    id: "local-visibility",
    icon: Globe,
    name: "Local AI Visibility Partner",
    forWho: "Owners who are great at the work and want the online part handled every month.",
    gets: [
      "A one-page website with a booking link",
      `${PARTNER_PLAN.socialPosts} social posts, ${PARTNER_PLAN.reels} Reel, and ${PARTNER_PLAN.graphics} graphic a month`,
      `${PARTNER_PLAN.websiteUpdates} website updates and ${PARTNER_PLAN.googleProfileUpdates} Google profile update a month`,
      `A ${PARTNER_PLAN.checkInMinutes}-minute check-in call each month`,
    ],
    price: `$${PARTNER_PLAN.monthlyPrice}`,
    cadence: "a month",
    fine: "Billed monthly through Stripe.",
    button: { label: "Start monthly", href: PARTNER_CHECKOUT_URL, external: true },
    more: { label: "See the full plan", to: "/ai-checkup#partner" },
  },
  {
    id: "google-reviews",
    icon: Star,
    name: "Google Reviews System",
    forWho: "Shops with happy customers and not enough Google reviews.",
    gets: [
      "A short text after every visit asking for a review",
      "A tap card for your counter that opens your review page",
      "A one-minute video each month with your new reviews and rating",
      "The full Visibility Partner plan included",
    ],
    price: `$${PARTNER_PLAN.monthlyPrice}`,
    cadence: "a month",
    fine: "Three-month starter. No setup fee. After the starter, cancel with a simple email.",
    button: { label: "Book a free call", href: CALENDLY_URL, external: true, main: true },
    more: { label: "Watch how it works", to: "/services#reviews-system" },
  },
];

const STEPS = [
  {
    title: "Get your free checkup",
    text: "Fill in a one-minute form. I research your business by hand and send a report card.",
  },
  {
    title: "Talk it through",
    text: "On a free 30-minute call we go over your report and pick the one thing to fix first.",
  },
  {
    title: "I do the work each month",
    text: "Posts, website updates, your Google profile, and reviews. You get a short check-in and the numbers.",
  },
];

const EXTRAS = [
  {
    name: "Local Visibility Setup",
    line: "A one-time Google profile fix plus your first month of Local Visibility help.",
    price: "$400",
    cadence: "one time",
    button: "Buy now",
    href: SETUP_CHECKOUT_URL,
  },
  {
    name: "Permit Alerts",
    line: "Monthly DFW building permit alerts for local trades, so you can bid first.",
    price: "$99",
    cadence: "a month",
    button: "Start monthly",
    href: PERMIT_CHECKOUT_URL,
  },
];

const OTHER_HELP = [
  {
    id: "ai-websites",
    icon: Globe,
    name: "A new website",
    line: "A clean, mobile-first site with your copy, contact forms, and SEO basics. Live in under two weeks, with a walkthrough so you can update it yourself.",
  },
  {
    id: "book-publishing",
    icon: BookOpen,
    name: "Publish your book",
    line: "Outline, writing plan, formatting, cover guidance, and your Amazon KDP listing. Done with you, step by step, until it is live.",
  },
  {
    id: "ai-workflow",
    icon: Workflow,
    name: "AI for your busywork",
    line: "I look at how you work, then set up Claude, Notion, and simple automations around it. You get the playbook and a 30-day check-in.",
  },
];

const FAQ = [
  {
    q: "How much of my time does this take?",
    a: "The checkup form takes about a minute. Monthly plans take one 30-minute check-in call a month. I do the rest.",
  },
  {
    q: "Do I need to know anything about AI?",
    a: "No. You tell me about your business. I handle the tools.",
  },
  {
    q: "Am I locked into a contract?",
    a: "The monthly plans bill each month through Stripe. The Google Reviews System starts with three months, then you can cancel with a simple email.",
  },
  {
    q: "Will you post fake reviews?",
    a: "Never. Fake reviews get a business banned from Google. We only ask real customers and reply to real reviews.",
  },
  {
    q: "Can you promise more customers?",
    a: "No one honest can. The promise is the work, done on time, plus the monthly numbers so you can see what changed.",
  },
  {
    q: "Where do we meet?",
    a: "Calls are on Zoom, so you can join from anywhere.",
  },
];

function OfferButton({ button }: { button: Offer["button"] }) {
  const cls = `${button.main ? "btn-cta" : "btn-secondary"} w-full`;
  return button.external ? (
    <a href={button.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {button.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  ) : (
    <Link to={button.href} className={cls}>
      {button.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

/** Shown under each main call button, so nobody hits a dead end if the calendar is full. */
function NoTimeLine({ center = false }: { center?: boolean }) {
  return (
    <p className={`mt-3 font-sans text-[13px] text-[#0A0F1A]/60 ${center ? "text-center" : ""}`}>
      No time that works?{" "}
      <Link to="/ai-checkup" className="font-semibold text-[#2F5C90] underline underline-offset-4">
        Request the free checkup
      </Link>{" "}
      and I'll reach out.
    </p>
  );
}

export default function Services() {
  return (
    <div className="page-warm min-h-screen bg-[#F7F4E8]">
      {/* Hero */}
      <section className="home-shell pt-8 md:pt-10">
        <div className="bubble px-6 py-12 text-center md:px-12 md:py-16">
          <p className="eyebrow text-[#2F5C90]">AI help for local businesses</p>
          <h1 className="font-display mx-auto mt-4 max-w-3xl text-[clamp(2.2rem,7vw,3.75rem)] font-extrabold leading-[1.05] text-[#0A0F1A]">
            Be the shop people find first.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-[18px] leading-relaxed text-[#0A0F1A]/70">
            I help local business owners show up on Google, get more real reviews, and stop losing calls. You run the
            business. I handle the online part.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-cta px-8 py-4 text-[16px]">
              Book a free call <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#offers" className="btn-secondary">
              See the offers
            </a>
          </div>
          <p className="mt-4 font-sans text-[13px] text-[#0A0F1A]/60">30 minutes on Zoom. No pitch.</p>
          <NoTimeLine center />
        </div>

        {/* Proof, facts only */}
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <li className="bubble flex items-center gap-3 px-5 py-4">
            <Check className="h-5 w-5 shrink-0 text-[#2F5C90]" aria-hidden="true" />
            <span className="font-sans text-[15px] text-[#0A0F1A]/80">3+ local businesses served so far.</span>
          </li>
          <li className="bubble flex items-center gap-3 px-5 py-4">
            <Check className="h-5 w-5 shrink-0 text-[#2F5C90]" aria-hidden="true" />
            <span className="font-sans text-[15px] text-[#0A0F1A]/80">
              {SAMPLE_REPORTS.length} real{" "}
              <Link to="/ai-checkup#samples" className="font-semibold text-[#2F5C90] underline underline-offset-4">
                sample checkups
              </Link>{" "}
              you can read now
            </span>
          </li>
          <li className="bubble flex items-center gap-3 px-5 py-4">
            <Check className="h-5 w-5 shrink-0 text-[#2F5C90]" aria-hidden="true" />
            <span className="font-sans text-[15px] text-[#0A0F1A]/80">Your checkup in 2 business days, free</span>
          </li>
        </ul>
      </section>

      {/* How it works */}
      <section className="section-y">
        <div className="home-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-[#2F5C90]">How it works</p>
            <h2 className="font-display mt-2 text-[30px] font-extrabold leading-[1.1] text-[#0A0F1A] md:text-[40px]">
              Three steps. Most of them are mine.
            </h2>
          </div>
          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="bubble relative p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9E4A6] font-display text-[18px] font-extrabold text-[#0A0F1A]">
                  {i + 1}
                </span>
                <h3 className="font-display mt-4 text-[18px] font-bold text-[#0A0F1A]">{s.title}</h3>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-[#0A0F1A]/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Offers */}
      <section id="offers" className="section-y scroll-mt-20">
        <div id="ai-consulting" className="home-shell scroll-mt-20">
          <div id="work-with-me" className="mx-auto max-w-2xl scroll-mt-20 text-center">
            <p className="eyebrow text-[#2F5C90]">Pick what fits</p>
            <h2 className="font-display mt-2 text-[30px] font-extrabold leading-[1.1] text-[#0A0F1A] md:text-[40px]">
              Simple offers. Clear prices.
            </h2>
            <p className="mt-3 font-sans text-[16px] text-[#0A0F1A]/70">
              Not sure which one? Start with the free checkup.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {OFFERS.map((o) => (
              <article key={o.id} id={o.id} className="bubble flex scroll-mt-24 flex-col p-6 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#447BBE]/10">
                    <o.icon className="h-5 w-5 text-[#2F5C90]" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-[20px] font-bold leading-tight text-[#0A0F1A]">{o.name}</h3>
                </div>
                <p className="mt-4 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A0F1A]/50">
                  Who it's for
                </p>
                <p className="mt-1 font-sans text-[15px] leading-relaxed text-[#0A0F1A]/80">{o.forWho}</p>
                <p className="mt-4 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A0F1A]/50">
                  What you get
                </p>
                <ul className="mt-2 flex-1 space-y-2">
                  {o.gets.map((g) => (
                    <li key={g} className="flex items-start gap-2 font-sans text-[15px] leading-snug text-[#0A0F1A]/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2F5C90]" aria-hidden="true" />
                      {g}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-sans text-[#0A0F1A]">
                  <span className="font-display text-[36px] font-extrabold">{o.price}</span>
                  {o.cadence && <span className="text-[15px] text-[#0A0F1A]/65"> {o.cadence}</span>}
                </p>
                {o.fine && <p className="mt-1 font-sans text-[13px] leading-snug text-[#0A0F1A]/60">{o.fine}</p>}
                <div className="mt-5">
                  <OfferButton button={o.button} />
                </div>
                {o.more && (
                  <Link
                    to={o.more.to}
                    className="mt-3 text-center font-sans text-[14px] font-semibold text-[#2F5C90] underline underline-offset-4"
                  >
                    {o.more.label}
                  </Link>
                )}
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[#447BBE]/20 bg-[#447BBE]/5 p-5">
            <p className="font-sans text-[14px] leading-relaxed text-[#0A0F1A]/75">
              <span className="font-bold text-[#0A0F1A]">What it is not.</span> No fake reviews, ever. No promise of
              revenue or a set number of new customers. The promise is the work, done on time, plus the monthly numbers.
            </p>
          </div>
        </div>

        {/* See the Google Reviews System work */}
        <div id="reviews-system" className="mt-14 scroll-mt-20">
          <div className="home-shell">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-[#2F5C90]">See it work</p>
              <h2 className="font-display mt-2 text-[30px] font-extrabold leading-[1.1] text-[#0A0F1A] md:text-[40px]">
                A review comes in. You reply in minutes.
              </h2>
              <p className="mt-3 font-sans text-[16px] text-[#0A0F1A]/70">
                Here is the Google Reviews System in about a minute of scrolling. This is an example. The business, the
                names, and the reviews are made up.
              </p>
            </div>
          </div>
          <ReviewsPhone />
        </div>

        {/* What a missed call costs */}
        <div id="missed-call" className="mt-14 scroll-mt-20">
          <div className="home-shell">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-[#2F5C90]">Why it matters</p>
              <h2 className="font-display mt-2 text-[30px] font-extrabold leading-[1.1] text-[#0A0F1A] md:text-[40px]">
                A missed call is a job that goes to the next guy.
              </h2>
              <p className="mt-3 font-sans text-[16px] text-[#0A0F1A]/70">
                Watch what one unanswered call can cost. This is an example. The caller and the dollar amount are made
                up, and it is not a promise of results.
              </p>
            </div>
          </div>
          <MissedCallPhone />
          <div className="home-shell mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/missed-call-calculator" className="btn-secondary">
              Try the free Missed Call Calculator
            </Link>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-cta">
              Book a free call <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="home-shell">
          {/* Smaller offers */}
          <h3 className="mt-10 text-center font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A0F1A]/60">
            Also available
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {EXTRAS.map((x) => (
              <div key={x.name} className="bubble flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[17px] font-bold text-[#0A0F1A]">{x.name}</p>
                  <p className="mt-1 font-sans text-[14px] leading-relaxed text-[#0A0F1A]/70">{x.line}</p>
                  <p className="mt-2 font-sans text-[15px] text-[#0A0F1A]">
                    <span className="font-bold">{x.price}</span> <span className="text-[#0A0F1A]/65">{x.cadence}</span>
                  </p>
                </div>
                <a href={x.href} target="_blank" rel="noopener noreferrer" className="btn-secondary shrink-0">
                  {x.button} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other ways I help */}
      <section className="section-y">
        <div className="home-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-[#2F5C90]">Other ways I help</p>
            <h2 className="font-display mt-2 text-[30px] font-extrabold leading-[1.1] text-[#0A0F1A] md:text-[40px]">
              Bigger projects, priced on a call.
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {OTHER_HELP.map((h) => (
              <div key={h.id} id={h.id} className="bubble flex scroll-mt-24 flex-col p-6">
                <h.icon className="h-6 w-6 text-[#2F5C90]" aria-hidden="true" />
                <h3 className="font-display mt-3 text-[18px] font-bold text-[#0A0F1A]">{h.name}</h3>
                <p className="mt-2 flex-1 font-sans text-[15px] leading-relaxed text-[#0A0F1A]/70">{h.line}</p>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 font-sans text-[15px] font-semibold text-[#2F5C90] underline underline-offset-4"
                >
                  Talk about it on a free call <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="section-y pb-12">
        <div className="home-shell max-w-3xl">
          <div className="text-center">
            <p className="eyebrow text-[#2F5C90]">Questions</p>
            <h2 className="font-display mt-2 text-[30px] font-extrabold leading-[1.1] text-[#0A0F1A] md:text-[40px]">
              What owners ask me
            </h2>
          </div>
          <div className="bubble mt-8 divide-y divide-black/10 px-6">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[17px] font-bold text-[#0A0F1A]">
                  {f.q}
                  <span className="text-[#0A0F1A]/40 transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-[#0A0F1A]/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
