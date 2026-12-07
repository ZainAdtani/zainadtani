import { Link } from "react-router-dom";
import { PARTNER_PLAN } from "@/data/ai-checkup";

const CALENDLY_URL = "https://calendly.com/zkadtani";

const websiteCards = [
  { icon: "⚡", title: "Fast Delivery", body: "From first call to live site in days. Not weeks. Not months. Days." },
  { icon: "📱", title: "Mobile First", body: "Over 60% of your visitors are on a phone. Your site works perfectly on all of them." },
  { icon: "🤖", title: "Built with AI", body: "I use the best AI tools available to build faster and smarter than traditional agencies." },
  { icon: "🎓", title: "You Own It", body: "Full walkthrough when done. You know how to update it yourself. No dependency on me." },
];

const websiteBullets = [
  "Discovery call to map your pages and goals",
  "Custom-built, mobile-first design",
  "Copy written for your audience",
  "SEO basics, contact forms, and CTAs",
  "Live in under two weeks",
  "Walkthrough so you can manage it yourself",
];

const bookCards = [
  { icon: "✍️", title: "Writing Support", body: "Stuck on chapter one? I help you get the ideas out of your head and onto the page." },
  { icon: "📐", title: "Professional Formatting", body: "Kindle, paperback, and PDF. Formatted exactly to Amazon's specs so it passes every time." },
  { icon: "🚀", title: "Amazon Launch", body: "I walk you through your KDP account, your listing, your cover, and your launch strategy." },
  { icon: "🎙️", title: "Audiobook Ready", body: "Want an audiobook version too? I'll show you how to record and distribute it yourself." },
];

const bookBullets = [
  "Concept clarity and outline session",
  "Writing plan with milestones that fit your schedule",
  "Cover design guidance",
  "KDP setup and listing optimization",
  "Launch week strategy",
  "Ongoing support until you're live",
];

const workflowCards = [
  { icon: "🔍", title: "Audit First", body: "I don't guess. I look at your actual workflow before suggesting anything." },
  { icon: "🧠", title: "Built Around Claude", body: "Claude is the most capable AI assistant available. I'll show you how to use it like a pro." },
  { icon: "📋", title: "You Get the Playbook", body: "Everything documented. You know what to run, when, and why. No black boxes." },
  { icon: "📞", title: "Follow-Up Included", body: "One 30-day check-in call included. We fine-tune what's working and fix what isn't." },
];

const workflowBullets = [
  "Workflow audit — find what's stealing your time",
  "Custom AI prompt library built for your role",
  "Automation setup using Claude and Notion",
  "System walkthrough and documentation",
  "30-day follow-up check-in included",
];

const offers = [
  {
    name: "Local Visibility Setup",
    details: ["Local visibility setup", "One-time service"],
    price: "$400",
    cadence: "one time",
    button: "Buy now",
    url: "https://buy.stripe.com/bJe5kDfpE0YI62L2oRa3u0h",
  },
  {
    name: "Local AI Visibility Partner",
    details: ["Four social posts per month", "Two website updates", "A 30-minute check-in"],
    price: "$250",
    cadence: "a month",
    button: "Start monthly",
    url: "https://buy.stripe.com/00wdR91yOazicr9aVna3u02",
  },
  {
    name: "Permit Alerts",
    details: ["Permit update alerts for local businesses", "New and changed permits in your area sent to you each month", "Monthly subscription"],
    price: "$99",
    cadence: "a month",
    button: "Start monthly",
    url: "https://buy.stripe.com/28E4gz5P4bDmcr92oRa3u0j",
  },
];

const ctaClass =
  "btn-secondary w-fit";

function FeatureCard({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="bubble flex items-start gap-4 p-6">
      <span className="text-2xl shrink-0">{icon}</span>
      <div>
        <h3 className="font-display font-bold text-[16px] text-[#0A0F1A] mb-1">{title}</h3>
        <p className="font-sans text-[14px] text-[#0A0F1A]/65 leading-relaxed">{body}</p>
      </div>
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-[#2F5C90] mt-0.5 text-[16px] shrink-0">✓</span>
      <span className="font-sans text-[15px] text-[#0A0F1A]/65">{children}</span>
    </div>
  );
}

export default function Services() {
  return (
    <div className="min-h-screen bg-[#F7F4E8]">
      

      {/* Section 1: Hero */}
      <section className="px-4 pt-10 pb-6 text-center">
        <div className="bubble mx-auto max-w-4xl px-6 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <span className="inline-block text-[11px] font-medium tracking-widest uppercase text-[#2F5C90] bg-[#447BBE]/10 border border-[#447BBE]/20 rounded-full px-4 py-1.5 mb-6">
            REAL WORK. REAL RESULTS.
          </span>
          <h1 className="font-display font-extrabold text-[clamp(2rem,8vw,3rem)] md:text-[64px] leading-[1.05] text-[#0A0F1A] mb-6">
            Let's Build<br />
            <span className="text-[#2F5C90]">Something Real.</span>
          </h1>
          <p className="font-sans text-[18px] text-[#0A0F1A]/65 max-w-2xl mx-auto mb-10 leading-relaxed">
            I work with small businesses and creators who are done waiting. Whether it's a website, a book, or a smarter workflow — I get it done fast and I get it done right.
          </p>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#DD5013] text-white font-sans font-semibold text-[16px] px-8 py-4 rounded-full hover:opacity-90 transition-opacity"
          >
            Book a Free Call →
          </a>
          <p className="font-sans text-[13px] text-[#0A0F1A]/55 mt-4">
            No pitch. No pressure. 30 minutes. That's it.
          </p>
        </div>
        </div>
      </section>

      {/* Section 2: Service 01 — AI Websites */}
      <section id="ai-consulting" className="scroll-mt-20 px-4 py-6">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="bubble flex flex-col gap-6 p-6 md:p-8">
            <span className="text-[11px] font-medium tracking-widest uppercase text-[#2F5C90] font-sans">
              SERVICE 01
            </span>
            <h2 className="font-display font-extrabold text-[40px] md:text-[48px] leading-[1.1] text-[#0A0F1A]">
              Your Website.<br />Built in Two Weeks.<br />
              <span className="text-[#2F5C90]">Not Two Months.</span>
            </h2>
            <p className="font-sans text-[16px] text-[#0A0F1A]/65 leading-relaxed max-w-md">
              Most small businesses are running on outdated sites or no site at all. I fix that. Fast. I use AI tools and modern design to build you a clean, mobile-first website that actually converts. You show up with the vision. I handle everything else.
            </p>
            <div className="flex flex-col gap-3">
              {websiteBullets.map((item) => <Bullet key={item}>{item}</Bullet>)}
            </div>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`mt-2 ${ctaClass}`}>
              Get Started →
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {websiteCards.map((c) => <FeatureCard key={c.title} {...c} />)}
          </div>
        </div>
      </section>

      {/* Section 3: Service 02 — Publish Your Book */}
      <section id="book-publishing" className="scroll-mt-20 px-4 py-6">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-1 gap-4 order-2 sm:grid-cols-2 md:order-1">
            {bookCards.map((c) => <FeatureCard key={c.title} {...c} />)}
          </div>
          <div className="bubble order-1 flex flex-col gap-6 p-6 md:order-2 md:p-8">
            <span className="text-[11px] font-medium tracking-widest uppercase text-[#2F5C90] font-sans">
              SERVICE 02
            </span>
            <h2 className="font-display font-extrabold text-[40px] md:text-[48px] leading-[1.1] text-[#0A0F1A]">
              Your Story<br />Belongs on<br />
              <span className="text-[#2F5C90]">Amazon.</span>
            </h2>
            <p className="font-sans text-[16px] text-[#0A0F1A]/65 leading-relaxed max-w-md">
              You have a book inside you. You just haven't finished it yet. I help everyday people write, format, and publish their first book on Amazon — Kindle, paperback, and audiobook. Done with you, not just for you. I've done it. I'll show you exactly how.
            </p>
            <div className="flex flex-col gap-3">
              {bookBullets.map((item) => <Bullet key={item}>{item}</Bullet>)}
            </div>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`mt-2 ${ctaClass}`}>
              Start Your Book →
            </a>
          </div>
        </div>
      </section>

      {/* Section 4: Service 03 — AI Workflow Consulting */}
      <section className="px-4 py-6">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="bubble flex flex-col gap-6 p-6 md:p-8">
            <span className="text-[11px] font-medium tracking-widest uppercase text-[#2F5C90] font-sans">
              SERVICE 03
            </span>
            <h2 className="font-display font-extrabold text-[40px] md:text-[48px] leading-[1.1] text-[#0A0F1A]">
              Stop Doing<br />What AI Can<br />
              <span className="text-[#2F5C90]">Do Better.</span>
            </h2>
            <p className="font-sans text-[16px] text-[#0A0F1A]/65 leading-relaxed max-w-md">
              You're spending hours every week on tasks that could be automated in an afternoon. I come in, audit your workflow, identify the leaks, and build you a custom AI system using Claude, Notion, and automation tools. One session can realistically save you 5 to 10 hours every week.
            </p>
            <div className="flex flex-col gap-3">
              {workflowBullets.map((item) => <Bullet key={item}>{item}</Bullet>)}
            </div>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`mt-2 ${ctaClass}`}>
              Book a Workflow Audit →
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {workflowCards.map((c) => <FeatureCard key={c.title} {...c} />)}
          </div>
        </div>
      </section>

      <section id="local-visibility" className="scroll-mt-20 px-4 py-6">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-[#2F5C90]">Local businesses</p>
          <h2 className="font-display font-extrabold text-[32px] md:text-[40px] leading-[1.1] text-[#0A0F1A] mt-3">
            See how you show up online
          </h2>
          <p className="font-sans text-[16px] text-[#0A0F1A]/75 mt-4 leading-relaxed">
            The free AI checkup is a report card on your website, Google reviews, social pages, and AI search.
            If you want that work handled each month, the Local AI Visibility Partner is ${PARTNER_PLAN.monthlyPrice}/month.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/ai-checkup" className={ctaClass}>Free AI Checkup</Link>
            <Link to="/ai-checkup#partner" className="btn-cta">See the ${PARTNER_PLAN.monthlyPrice}/month plan</Link>
          </div>
        </div>
      </section>

      {/* Google Reviews add-on */}
      <section id="google-reviews" className="scroll-mt-20 px-4 py-6">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bubble p-6 md:p-10">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[11px] font-medium tracking-widest uppercase text-[#2F5C90] font-sans">
                GOOGLE REVIEWS
              </span>
              <h2 className="font-display font-extrabold text-[32px] md:text-[40px] leading-[1.1] text-[#0A0F1A] mt-3">
                More Google reviews, without chasing anyone
              </h2>
              <p className="font-sans text-[16px] text-[#0A0F1A]/65 mt-4 leading-relaxed">
                Your happy customers rarely leave a review because nobody asks. We ask for you, right after every visit, and put a tap card on your counter.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <FeatureCard icon="1" title="We ask after every visit" body="A short text goes out after the groom or the pickup, asking for a Google review. No awkward ask at the counter." />
              <FeatureCard icon="2" title="One tap at the counter" body="A branded tap card. The customer taps their phone and lands straight on your review page." />
              <FeatureCard icon="3" title="One minute a month" body="A short video shows your new reviews, your star rating, and what changed. You watch it in a minute and know it is working." />
            </div>
            <p className="font-sans text-[16px] text-[#0A0F1A] mt-8 text-center leading-relaxed">
              <span className="font-display font-extrabold">$250 a month</span>, with the full Visibility Partner package included. Three-month starter. No setup fee. Cancel with a simple email after the starter.
            </p>
            <div className="mt-6 rounded-2xl border border-[#447BBE]/20 bg-[#447BBE]/5 p-5">
              <h3 className="font-display font-bold text-[16px] text-[#0A0F1A] mb-2">What it is not</h3>
              <p className="font-sans text-[14px] text-[#0A0F1A]/65 leading-relaxed">
                No fake reviews, ever. We ask real customers and reply to real reviews. Fake ones get a business banned from Google, so the system only works with real ones. No promise of revenue or a set number of new clients. The promise is the work, done on time, plus the monthly numbers.
              </p>
            </div>
            <div className="mt-8 flex justify-center">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-cta">
                Book a 10-minute call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Work with me — pricing */}
      <section id="work-with-me" className="scroll-mt-20 px-4 py-6">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-medium tracking-widest uppercase text-[#2F5C90] font-sans">
              WORK WITH ME
            </span>
            <h2 className="font-display font-extrabold text-[36px] md:text-[44px] leading-[1.1] text-[#0A0F1A] mt-3">
              Simple offers. Clear prices.
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <div
                key={offer.name}
                className="bubble flex flex-col p-8 text-center"
              >
                <h3 className="font-display font-bold text-[22px] text-[#0A0F1A]">{offer.name}</h3>
                <p className="mt-4 font-sans text-[#0A0F1A]">
                  <span className="font-display font-extrabold text-[34px]">{offer.price}</span>
                  <span className="text-[15px] text-[#0A0F1A]/65"> {offer.cadence}</span>
                </p>
                <ul className="mt-4 flex-1 list-disc pl-5 text-left text-muted-foreground">{offer.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                <a
                  href={offer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary mt-8 w-full"
                >
                  {offer.button}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Not sure strip */}
      <section className="px-4 py-6">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <h3 className="font-display font-bold text-[28px] text-[#0A0F1A] mb-2">
              Not sure which service fits?
            </h3>
            <p className="font-sans text-[16px] text-[#0A0F1A]/65">
              Book a 30-minute call and we'll figure it out together. First call is always free.
            </p>
          </div>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#DD5013] text-white font-sans font-semibold text-[16px] px-8 py-4 rounded-full hover:opacity-90 transition-opacity whitespace-normal"
          >
            Schedule a Free Call →
          </a>
        </div>
      </section>
    </div>
  );
}
