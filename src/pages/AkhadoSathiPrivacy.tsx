const SUPPORT_EMAIL = "za.backup1@gmail.com";

const paragraphClass = "mt-5 font-sans text-[16px] leading-[1.8]";
const headingClass = "mt-10 font-display text-[24px] leading-[1.2]";
const linkClass = "text-primary underline underline-offset-4";

const SECTIONS = [
  {
    heading: "What stays on your phone",
    text: "Your place, saved verses, progress and settings. We never receive them. Deleting the app deletes them.",
  },
  {
    heading: "Backups",
    text: "On iPhone, Apple may include the app's data in your backup. On Android, cloud backup is turned off for this app. We cannot see your data either way.",
  },
  {
    heading: "Reminder",
    text: "If you turn on the daily reminder, your phone schedules it by itself. Nothing is sent to us.",
  },
  {
    heading: "Internet and sharing",
    text: "The verses are inside the app and the app sends nothing to us. It opens a web page only if you tap the SalmanSpiritual, Privacy policy or Support link. It shares a verse only if you tap Share and choose where to send it.",
  },
  {
    heading: "Children",
    text: "The app does not collect information from anyone, including children.",
  },
  {
    heading: "Changes",
    text: "If this ever changes, we will update this policy first.",
  },
];

const AkhadoSathiPrivacy = () => (
  <div className="home-shell home-reading py-10 md:py-16 text-foreground">
    <div className="bubble home-pad">
      <h1 className="font-display text-3xl md:text-4xl leading-tight">
        Akhado Sathi Privacy Policy
      </h1>

      <p className={paragraphClass}>
        Akhado Sathi has no account, no ads, no purchases and no tracking. We do not collect any information about you.
      </p>

      {SECTIONS.map(({ heading, text }) => (
        <section key={heading}>
          <h2 className={headingClass}>{heading}</h2>
          <p className={paragraphClass}>{text}</p>
        </section>
      ))}

      <h2 className={headingClass}>Who we are</h2>
      <p className={paragraphClass}>
        Made by Adtani Education Ventures LLC. Questions:{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
          {SUPPORT_EMAIL}
        </a>
        .{" "}
        <a href="/akhado-sathi-support" className={linkClass}>Akhado Sathi support</a>
      </p>

      <p className="mt-8 font-sans text-[14px]">Updated December 31, 2026.</p>
    </div>
  </div>
);

export default AkhadoSathiPrivacy;
