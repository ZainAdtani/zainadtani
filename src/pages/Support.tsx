import { LIVE_IPHONE_APPS } from "@/data/iphoneApps";

const linkClass = "text-primary underline underline-offset-4";

export default function Support() {
  return (
    <div className="home-shell home-reading py-10 md:py-16 text-foreground">
      <article className="bubble home-pad font-sans text-base leading-relaxed space-y-6">
        <h1 className="font-display text-3xl md:text-4xl leading-tight">Support for our apps</h1>
        <p>Need help with an app, a service, or a booking? Reach us any of these ways. If it is about an app, tell us which one.</p>
        <div className="space-y-3 break-words">
          <p>Email: <a href="mailto:za.backup1@gmail.com" className={linkClass}>za.backup1@gmail.com</a></p>
          <p>Book a free call: <a href="https://calendly.com/zkadtani" className={linkClass}>https://calendly.com/zkadtani</a></p>
          <p>Office: 1909 Central Drive, Suite 201, Bedford, TX 76021</p>
        </div>
        <p>We reply within 1 business day.</p>

        <h2 className="font-display text-2xl leading-tight">On the App Store</h2>
        <ul className="space-y-3">
          {LIVE_IPHONE_APPS.map((app) => (
            <li key={app.name}>
              <a href={app.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} font-semibold`}>{app.name}</a>
              <span className="block">{app.sentence}</span>
            </li>
          ))}
        </ul>

        <h2 className="font-display text-2xl leading-tight">Coming soon</h2>
        <p>
          <span className="font-semibold">Z Tanks</span>
          <span className="block">
            Track how much you have left in each AI tool. The iPhone and iPad app is in testing now. Read the{" "}
            <a href="/z-tanks-app-privacy" className={linkClass}>Z Tanks app privacy policy</a>.
          </span>
        </p>

        <p>Adtani Education Ventures LLC</p>
      </article>
    </div>
  );
}
