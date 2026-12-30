const CONTACT_EMAIL = "zainadtani@gmail.com";

const paragraphClass = "mt-5 font-sans text-[16px] leading-[1.8]";

const ZTanksPrivacy = () => {
  return (
    <div className="home-shell home-reading py-10 md:py-16 text-foreground">
      <div className="bubble home-pad">
        <h1 className="font-display text-3xl md:text-4xl leading-tight">
          Z Tanks Privacy Policy
        </h1>

        <div className="mt-8 h-px w-full bg-[#0A0F1A]/10" />

        <p className={paragraphClass}>Z Tanks collects no personal data.</p>

        <p className={paragraphClass}>
          The extension reads usage numbers from the AI accounts already signed into your own Chrome, and it stores those readings only in your browser local storage on this device.
        </p>

        <p className={paragraphClass}>
          Z Tanks has no server, sends nothing anywhere, and shares nothing with anyone.
        </p>

        <p className={paragraphClass}>
          You can clear the stored readings at any time by removing the extension or clearing its site data.
        </p>

        <p className={paragraphClass}>
          Contact:{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-primary underline underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
        </p>

        <p className={paragraphClass}>
          Using the iPhone or iPad app? Read the{" "}
          <a href="/z-tanks-app-privacy" className="text-primary underline underline-offset-4">
            Z Tanks app privacy policy
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default ZTanksPrivacy;
