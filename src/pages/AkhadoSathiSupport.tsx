const SUPPORT_EMAIL = "za.backup1@gmail.com";

const paragraphClass = "mt-5 font-sans text-[16px] leading-[1.8]";
const headingClass = "mt-10 font-display text-[24px] leading-[1.2]";
const linkClass = "text-primary underline underline-offset-4";

const SECTIONS = [
  {
    heading: "A word in a verse looks wrong",
    text: "The text comes from SalmanSpiritual.com. Gujarati is shown as their printed pages. Email us the day, the verse number and what looks wrong.",
  },
  {
    heading: "How do I make the text bigger?",
    text: "For Roman letters, open Settings in the app and tap the large A. For Gujarati, tap the page, then pinch to zoom.",
  },
  {
    heading: "Why can the Gujarati and Roman words differ?",
    text: "They come from two different editions. We show each one as its source has it.",
  },
  {
    heading: "Where is my progress kept?",
    text: "Only on your phone. Deleting the app deletes it.",
  },
];

const AkhadoSathiSupport = () => (
  <div className="home-shell home-reading py-10 md:py-16 text-foreground">
    <div className="bubble home-pad">
      <h1 className="font-display text-3xl md:text-4xl leading-tight">
        Akhado Sathi Support
      </h1>

      <p className={paragraphClass}>
        Need help? Email{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
          {SUPPORT_EMAIL}
        </a>
        . Please tell us your phone model, its software version and what happened.
      </p>

      {SECTIONS.map(({ heading, text }) => (
        <section key={heading}>
          <h2 className={headingClass}>{heading}</h2>
          <p className={paragraphClass}>{text}</p>
        </section>
      ))}

      <p className={paragraphClass}>
        Akhado Sathi is an independent family project made by Adtani Education Ventures LLC. It is not an official app of any community or institution.{" "}
        <a href="/akhado-sathi-privacy" className={linkClass}>Privacy Policy</a>
      </p>
    </div>
  </div>
);

export default AkhadoSathiSupport;
