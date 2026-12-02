import { Link } from "react-router-dom";
import { NEWSLETTER_NAME, NEWSLETTER_SUBSCRIBE_URL } from "@/data/newsletter";
const CALENDLY_URL = "https://calendly.com/zkadtani";

export function ClosingCard() {
  return (
    <section id="contact" className="py-8 scroll-mt-20 text-center">
      <div className="bubble home-pad home-shell">
        <h2 className="font-display text-[30px] md:text-[40px] leading-[1.15] tone-heading">
          What should we do first?
        </h2>
        <p className="font-sans text-[16px] leading-relaxed tone-muted mt-4">
          Whether it's a website, a book, or a smarter way to run your business, let's talk. First
          call is free.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-cta">
            Book a Call
          </a>
          <Link to="/ai-checkup" className="btn-secondary">Free AI Checkup</Link>
          <a
            href={NEWSLETTER_SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-center text-primary underline"
          >
            Join {NEWSLETTER_NAME}
          </a>
        </div>
      </div>
    </section>
  );
}
