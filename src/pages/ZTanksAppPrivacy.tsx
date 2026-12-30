const SUPPORT_EMAIL = "za.backup1@gmail.com";

const paragraphClass = "mt-5 font-sans text-[16px] leading-[1.8]";
const headingClass = "mt-10 font-display text-[24px] leading-[1.2]";

const SECTIONS = [
  {
    heading: "What you type in",
    text: "You type in the tank names, numbers, dates, costs and notes yourself. They are stored only on your iPhone or iPad. If you use device backups, they may be part of your own backup.",
  },
  {
    heading: "No account, no tracking",
    text: "The app has no account, no server, no ads, no analytics and no tracking. It does not connect to any AI service and never asks for a password. We never receive your information.",
  },
  {
    heading: "Reminders",
    text: "Reminders are off until you turn them on. Your device then asks if Z Tanks may send notifications. Reminders are created and scheduled on your device, not sent from a server. You can turn them off in the app or in Settings at any time.",
  },
  {
    heading: "Home Screen widget",
    text: "The widget shows your tank names and numbers. It reads them from storage on your device that only the app and its widget share. Anyone who can see your screen can see what the widget shows.",
  },
  {
    heading: "Deleting your information",
    text: "Delete a tank to remove its numbers, dates and notes. Delete the app to remove everything it stored on your device.",
  },
];

const ZTanksAppPrivacy = () => (
  <div className="home-shell home-reading py-10 md:py-16 text-foreground">
    <div className="bubble home-pad">
      <h1 className="font-display text-3xl md:text-4xl leading-tight">
        Z Tanks App Privacy Policy
      </h1>

      <p className={paragraphClass}>
        This policy covers the Z Tanks app for iPhone and iPad, from Adtani Education Ventures LLC. The app collects no personal data.
      </p>

      {SECTIONS.map(({ heading, text }) => (
        <section key={heading}>
          <h2 className={headingClass}>{heading}</h2>
          <p className={paragraphClass}>{text}</p>
        </section>
      ))}

      <h2 className={headingClass}>Questions</h2>
      <p className={paragraphClass}>
        Email{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary underline underline-offset-4">
          {SUPPORT_EMAIL}
        </a>
        . The Z Tanks Chrome extension has{" "}
        <a href="/z-tanks-privacy" className="text-primary underline underline-offset-4">
          its own privacy policy
        </a>
        .
      </p>

      <p className="mt-8 font-sans text-[14px]">Updated December 23, 2026.</p>
    </div>
  </div>
);

export default ZTanksAppPrivacy;
