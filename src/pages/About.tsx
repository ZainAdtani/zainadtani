import { Helmet } from "react-helmet-async";
import { NEWSLETTER_HOST, NEWSLETTER_NAME } from "@/data/newsletter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Youtube, Linkedin, Calendar, ExternalLink } from "lucide-react";
import zainSimba from "@/assets/zain-simba.webp";
import qbBadge from "@/assets/quickbooks-level2-badge.png";
import awsBadge from "@/assets/aws-cloud-practitioner-badge.png";
import eagleScoutBadge from "@/assets/eagle-scout-badge.png";
import { ROLE_MODELS } from "@/data/roleModels";

function faviconFor(url?: string) {
  try {
    const u = new URL(url!);
    return `https://www.google.com/s2/favicons?domain=${u.hostname}&sz=128`;
  } catch {
    return "";
  }
}

import { StoryTimeline } from "@/components/StoryTimeline";

const About = () => {
  return (
    <div className="min-h-screen bg-[#F7F4E8]">
      <Helmet>
        <title>About Zain Adtani — AI Consultant & Author in DFW Texas</title>
        <meta name="description" content="Get to know Zain Adtani — an AI consultant, author, and systems builder based in Dallas-Fort Worth helping small businesses use AI and helping everyday people publish books." />
        <meta property="og:title" content="About Zain Adtani — AI Consultant & Author" />
        <meta property="og:description" content="AI consultant, author, and systems builder in Dallas-Fort Worth helping small businesses use AI and publish books." />
        <meta property="og:type" content="profile" />
        <link rel="canonical" href="https://zainadtani.com/about" />
      </Helmet>
      <main className="container mx-auto px-4 py-10 md:py-16 max-w-5xl">
        {/* Photo */}
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12 mb-6">
          <div className="bubble flex justify-center p-6 md:col-span-5">
            <img
              src={zainSimba} fetchPriority="high"
              alt="Zain with Simba"
              className="h-64 w-64 rounded-[26px] object-cover md:h-80 md:w-80"
            />
          </div>
          <div className="bubble space-y-4 p-6 text-center md:col-span-7 md:p-8 md:text-left">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-[#0A0F1A]">Hey, I'm Zain.</h1>
            <p className="text-lg text-[#0A0F1A]/70 italic">
              Mechanical Engineer. Eagle Scout. Author. AI consultant.
            </p>
            <StoryTimeline className="text-[#0A0F1A]/80 leading-relaxed">
              <p>Hey friends. I'm Zain Adtani. Most people call me Z.</p>
              <p>
                I'm an AI consultant, a licensed financial professional, and an author, based in
                Dallas-Fort Worth.
              </p>
              <p>I teach families how money actually works. Then I help them protect it.</p>
              <p>
                Most families are not broke. They are unprepared. So I explain life insurance, wills,
                and trusts in plain words. Education first. No pitch. No pressure.
              </p>
              <p>
                I do this for family first. My goal is to retire my mom with peace of mind, and to
                help every family I teach feel prepared instead of worried.
              </p>
              <p>
                I also help small businesses use practical AI without the overwhelm, and I help people
                publish the book they keep putting off.
              </p>
              <p>
                Every morning I send{" "}
                <a href={NEWSLETTER_HOST} target="_blank" rel="noopener noreferrer" className="text-[#447BBE] hover:underline">{NEWSLETTER_NAME}</a>
                : one useful money idea, one fun thing, and one line to remember.
              </p>
              <p>I run all of this through Adtani Education Ventures LLC.</p>
              <p>Glad you're here.</p>
            </StoryTimeline>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { value: "4", label: "Languages spoken" },
            { value: "Eagle Scout", label: "BSA" },
            { value: "UTSA BSME", label: "Dean's List" },
          ].map((stat) => (
            <div key={stat.label} className="bubble p-5 text-center">
              <p className="text-xl md:text-2xl font-bold text-[#0A0F1A]">{stat.value}</p>
              <p className="mt-1 text-xs text-[#0A0F1A]/60">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mb-16">
          <Button asChild size="lg" className="rounded-full bg-[#DD5013] text-white hover:bg-[#C4460F] px-8 text-base font-semibold">
            <a href="https://calendly.com/zkadtani" target="_blank" rel="noopener noreferrer">
              Book a Free Call
            </a>
          </Button>
        </div>

        {/* Social buttons */}
        <div className="flex justify-center gap-4 mb-16">
          <Button asChild size="lg" className="rounded-full bg-[#DD5013] text-white hover:bg-[#C4460F]">
            <a href="https://www.youtube.com/@BuildThenProtect" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Youtube className="h-5 w-5" />
              YouTube
            </a>
          </Button>
          <Button asChild size="lg" className="rounded-full bg-[#447BBE] text-white hover:bg-[#2F5C90]">
            <a href="https://www.linkedin.com/in/zainadtani" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Linkedin className="h-5 w-5" />
              LinkedIn
            </a>
          </Button>
        </div>

        {/* Divider */}
        <div className="w-16 h-px bg-primary/30 mx-auto mb-16" />

        {/* Credentials & Certifications */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Credentials & Certifications</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { image: qbBadge, title: "QuickBooks Certified ProAdvisor", desc: "Level 2" },
              { image: awsBadge, title: "AWS Cloud Practitioner", desc: "Amazon Web Services" },
              { image: eagleScoutBadge, title: "Eagle Scout", desc: "Earned 2017" },
            ].map((cred) => (
              <Card key={cred.title} className="p-6 flex flex-col items-center gap-3 text-center">
                <img src={cred.image} alt={cred.title} className="w-16 h-16 object-contain" />
                <h3 className="font-semibold text-foreground text-sm">{cred.title}</h3>
                <p className="text-xs text-muted-foreground">{cred.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* People I Look Up To */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">People I Look Up To</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ROLE_MODELS.map((rm) => (
              <Card key={rm.name} className="p-5 flex gap-4">
                <img
                  src={rm.image}
                  alt={rm.imageAlt}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground text-sm">{rm.name}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{rm.role}</p>
                  <p className="text-xs text-muted-foreground line-clamp-3 mb-2">{rm.bio}</p>
                  <a
                    href={rm.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    <img src={faviconFor(rm.website)} alt="" className="w-3 h-3" />
                    Website
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};

export default About;
