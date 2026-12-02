import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { TiltCard } from "@/components/motion/TiltCard";
import pokemonImg from "@/assets/pokemon-pokedex.webp";
import harryPotterImg from "@/assets/harry-potter-world.webp";

const PROJECTS = [
  {
    title: "Zain's Notion Pokédex",
    description:
      "All 151 original Pokémon. Every stat, type, height, weight, and HP. Filterable and built entirely in Notion.",
    image: pokemonImg,
    href: "/pokedex",
    cta: "Open the Pokédex →",
    badge: "151 Pokémon",
    badgeBg: "#DD5013",
  },
  {
    title: "Harry Potter World",
    description:
      "A Hogwarts-themed hub built in Notion. Books, audiobooks, key story moments, and lore. For the obsessed.",
    image: harryPotterImg,
    href: "/harry-potter",
    cta: "Enter the Wizarding World →",
    badge: "Hogwarts Built",
    badgeBg: "#447BBE",
  },
  {
    title: "AI Songs",
    description:
      "Fun study music made with AI to help you remember tricky topics. Press play and learn.",
    image: "/images/projects/ai-songs.webp",
    href: "/projects/ai-songs",
    cta: "Listen Now →",
    badge: "AI Made",
    badgeBg: "#8B5CF6",
  },
];

const Lab = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>The Lab — Just For Fun | Zain Adtani</title>
        <meta
          name="description"
          content="Pokémon, Harry Potter, and other side projects Zain built for fun in Notion."
        />
      </Helmet>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <p className="font-sans text-[12px] font-medium tracking-widest uppercase text-[#447BBE] text-center">
            THE LAB · JUST FOR FUN
          </p>
          <h1 className="font-display font-extrabold text-[40px] md:text-[56px] leading-[1.1] text-[#447BBE] text-center mt-3">
            Not everything has to make money.
          </h1>
          <p className="font-sans text-[16px] text-muted-foreground text-center mt-4 max-w-2xl mx-auto">
            Sometimes I build things because they're cool. Pokémon. Harry Potter. More coming.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {PROJECTS.map((p) => (
              <TiltCard
                key={p.title}
                className={`rounded-xl overflow-hidden bg-card border border-[#447BBE]/20 flex flex-col hover:border-[#447BBE] ${p.href === "/pokedex" || p.href === "/harry-potter" ? "wiggle-hover" : ""}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} className="wiggle-target w-full h-full object-cover" decoding="async" />
                  <span
                    className="absolute top-3 left-3 rounded-full text-white text-xs font-semibold px-3 py-1.5"
                    style={{ backgroundColor: p.badgeBg }}
                  >
                    {p.badge}
                  </span>
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h3 className="font-sans font-bold text-xl text-foreground">{p.title}</h3>
                  <p className="text-sm text-[#D97706] flex-1">{p.description}</p>
                  <Link
                    to={p.href}
                    className="mt-2 inline-flex items-center justify-center w-full bg-[#DD5013] text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity btn-shine btn-glow"
                  >
                    {p.cta}
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Lab;
