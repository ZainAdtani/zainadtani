const SUPPORT_EMAIL = "za.backup1@gmail.com";

const paragraphClass = "mt-5 font-sans text-[16px] leading-[1.8]";
const headingClass = "mt-10 font-display text-[24px] leading-[1.2]";
const linkClass = "text-primary underline underline-offset-4";

const SECTIONS = [
  {
    heading: "A word in a verse looks wrong",
    text: "The text is a first reading from a handwritten copy and is being checked. Email us the verse number and the correct word.",
  },
  {
    heading: "How do I make the text bigger?",
    text: "Open Settings in the app and tap the large A.",
  },
  {
    heading: "Why does Roman show only a few words?",
    text: "Roman letters show the opening words of each verse. Gujarati shows the whole verse.",
  },
  {
    heading: "Where is my progress kept?",
    text: "Only on your iPhone. Deleting the app deletes it.",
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
        . Please tell us your iPhone model, your iOS version and what happened.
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
