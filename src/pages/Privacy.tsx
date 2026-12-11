export default function Privacy() {
  return (
    <div className="home-shell home-reading py-10 md:py-16 text-foreground">
      <article className="bubble home-pad font-sans text-base leading-relaxed space-y-6">
        <h1 className="font-display text-3xl md:text-4xl leading-tight">Privacy Policy for the Adtani Education Ventures app</h1>
        <p>Last updated: December 11, 2026</p>
        <p>The short version: this app does not collect any data about you.</p>
        <section className="space-y-3">
          <h2 className="sub-heading text-xl">What the app does not do</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>No account or sign-in.</li>
            <li>No analytics, ads, or tracking of any kind.</li>
            <li>No location, contacts, photos, camera, or microphone access.</li>
            <li>Nothing you do in the app is saved or sent to us.</li>
          </ul>
        </section>
        <section className="space-y-3">
          <h2 className="sub-heading text-xl">Links that leave the app</h2>
          <p>Some buttons open other services outside the app: Calendly (booking a call), Google Forms (the free AI Checkup), Stripe (checkout), WhatsApp, your email app, and the App Store. When you use those, their own privacy policies apply to anything you enter there.</p>
        </section>
        <section className="space-y-3">
          <h2 className="sub-heading text-xl">Children</h2>
          <p>The app is not made for children under 13 and does not knowingly collect data from anyone.</p>
        </section>
        <section className="space-y-3">
          <h2 className="sub-heading text-xl">Changes</h2>
          <p>If this policy changes, the new version will be posted on this page with a new date.</p>
        </section>
        <section className="space-y-3">
          <h2 className="sub-heading text-xl">Contact</h2>
          <p>Adtani Education Ventures LLC<br />1909 Central Drive, Suite 201, Bedford, TX 76021<br />za.backup1@gmail.com</p>
        </section>
      </article>

      <details className="bubble home-pad mt-6 font-sans text-sm leading-relaxed">
        <summary className="cursor-pointer font-semibold">About this website, separate from the app</summary>
        <div className="mt-4 space-y-4">
          <p>The policy above describes the Adtani Education Ventures app. This website uses the services described below.</p>
          <p>Lovable's visitor analytics uses no cookies, stores nothing on your device, does not keep IP addresses, and does not identify visitors. Lovable collects this data for us. <a href="https://lovable.dev/privacy" className="text-primary underline underline-offset-4">Lovable's privacy policy</a> explains how it handles it.</p>
          <p>It records pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year.</p>
          <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
          <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p>
          <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
          <ul className="list-disc pl-6 space-y-3">
            <li>The chat assistant sends the messages you submit to Lovable Cloud and Lovable's AI service, using Google Gemini, to produce answers. The publishing tool sends your book topic, audience and genre to Anthropic through Lovable Cloud. Your browser keeps the chat message count for the current session. Lovable Cloud keeps hashed request identifiers and request counts to limit misuse.</li>
            <li>Contact forms send the details you enter to Formspree or FormSubmit for delivery to us. The Owner Stress Test saves your email, business name and report in Lovable Cloud for us, and keeps submission timing in your browser.</li>
            <li>Newsletter signups send your email to Beehiiv. The newsletter feed also loads from Beehiiv.</li>
            <li>Stripe handles checkout and receives purchase details. Lovable Cloud checks your Stripe session to provide a Z Tiles download. Your browser saves a download identifier.</li>
            <li>Prompt favorites and book cover links are saved in your browser. Book cover searches and images can load from Open Library and Google Books. Fonts and some icons load from Google. These providers receive the requests for their content. Your browser also saves a recent reload time to recover from a failed page load.</li>
            <li>The Harry Potter page embeds Suno songs. Loading those players sends requests to Suno, which handles player data under its own privacy policy.</li>
            <li>External links, including Calendly, Google Forms, WhatsApp, email, the App Store and social sites, take you to other services. Those services receive what you submit there and handle it under their own policies.</li>
          </ul>
        </div>
      </details>
    </div>
  );
}