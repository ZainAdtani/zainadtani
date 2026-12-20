const CONTACT_EMAIL = "zkadtani@gmail.com";

const paragraphClass = "mt-5 font-sans text-[16px] text-white/85 leading-[1.8]";

const ZTanksPrivacy = () => {
  return (
    <div className="min-h-screen bg-background text-white">
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <h1 className="text-[40px] md:text-[58px] leading-[1.05] tracking-[0.01em] text-white">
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
            className="text-[#447BBE] underline underline-offset-2 hover:text-[#447BBE]"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
};

export default ZTanksPrivacy;
