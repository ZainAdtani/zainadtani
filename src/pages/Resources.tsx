import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

interface ResourcePost {
  category: string;
  title: string;
  text: string;
  link: { label: string; to: string; external?: boolean };
}

const POSTS: ResourcePost[] = [
  {
    category: "Free tool",
    title: "Free Missed Call Calculator",
    text: "See what missed calls cost your business each month. Free, and it takes two minutes.",
    link: { label: "Open the calculator", to: "/missed-call-calculator" },
  },
  {
    category: "Quiz",
    title: "The Owner Stress Test",
    text: "A short test that shows where your business is leaking time and money.",
    link: { label: "Take the test", to: "/owner-stress-test" },
  },
  {
    category: "Free guide",
    title: "The AI Checkup",
    text: "A plain English checkup of where AI can save your business time first.",
    link: { label: "Start the checkup", to: "/ai-checkup" },
  },
  {
    category: "Prompt library",
    title: "My Prompt Library",
    text: "The prompts I actually use in my work, free to copy.",
    link: { label: "Browse the prompts", to: "/ai-prompts" },
  },
  {
    category: "Quiz",
    title: "Term Life vs Whole Life",
    text: "Not sure which life insurance fits you? This short quiz shows the difference in plain words.",
    link: { label: "Take the quiz", to: "/resources/term-vs-whole-life-quiz" },
  },
  {
    category: "Newsletter",
    title: "The Z Letter",
    text: "My short daily note on AI, money, and building. Two minutes, no fluff.",
    link: { label: "Read The Z Letter", to: "/the-z-letter" },
  },
  {
    category: "Daily notes",
    title: "Life Notes",
    text: "Short lines I live by. A new one is featured every day.",
    link: { label: "Read Life Notes", to: "/lifenotes" },
  },
  {
    category: "Money",
    title: "Investing",
    text: "Simple steps to grow your money over time.",
    link: { label: "Open Investing", to: "/investing" },
  },
  {
    category: "Tools",
    title: "Tools I Use",
    text: "Everything I use, organized by category.",
    link: { label: "See the tools", to: "/tools" },
  },
  {
    category: "Projects",
    title: "Fun Projects",
    text: "Side projects, experiments, and fun builds.",
    link: { label: "See the projects", to: "/projects" },
  },
  {
    category: "The Lab",
    title: "The Lab",
    text: "Sometimes I build things because they're cool. Pokémon. Harry Potter. More coming.",
    link: { label: "Enter the Lab", to: "/lab" },
  },
  {
    category: "Free guides",
    title: "Digital Product HQ",
    text: "Free guides and simple tools, all in one place.",
    link: { label: "Open Digital Product HQ", to: "/digital-products" },
  },
  {
    category: "Prompt library",
    title: "12 Starter Prompts",
    text: "Steal these. Use them today. No signup required.",
    link: { label: "Get the 12 prompts", to: "/prompts" },
  },
  {
    category: "Free courses",
    title: "Claude Academy",
    text: "Free courses from Anthropic on Claude, Claude Code, and practical AI. The best free classroom I have found.",
    link: { label: "Visit Claude Academy", to: "https://academy.claude.com", external: true },
  },
  {
    category: "Prompt library",
    title: "prompts.chat",
    text: "A big free library of prompts for writing, coding, images and research. I grab from it often.",
    link: { label: "Visit prompts.chat", to: "https://prompts.chat", external: true },
  },
  {
    category: "Free tools",
    title: "OpenAlternative",
    text: "Free, open source swaps for the paid tools you use every day. Check here before you renew anything.",
    link: { label: "Visit OpenAlternative", to: "https://openalternative.co", external: true },
  },
  {
    category: "Free API keys",
    title: "NVIDIA Build",
    text: "Free API keys for strong AI models like Kimi, GLM and DeepSeek. Good for testing ideas at zero cost.",
    link: { label: "Visit NVIDIA Build", to: "https://build.nvidia.com", external: true },
  },
  {
    category: "AI builder",
    title: "Google AI Studio",
    text: "Describe an app and Google builds it. A fast free way to test an idea.",
    link: { label: "Visit Google AI Studio", to: "https://aistudio.google.com", external: true },
  },
  {
    category: "Security tool",
    title: "Strix",
    text: "An open source tool that attacks your app like a hacker and shows you the holes first. Sharp, and worth it.",
    link: { label: "Visit Strix", to: "https://strix.ai", external: true },
  },
];

export default function Resources() {
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return POSTS;
    return POSTS.filter((post) =>
      [post.title, post.text, post.category, post.link.label].join(" ").toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="page-warm min-h-screen">
      <Helmet>
        <title>Resources — Tools, Books & Links I Recommend | Zain Adtani</title>
        <meta name="description" content="A curated library of tools, books, articles, and links Zain Adtani recommends for AI, building small businesses, writing, and personal growth." />
        <meta property="og:title" content="Resources — Zain Adtani's Recommended Tools & Reading" />
        <meta property="og:description" content="Curated tools, books, articles, and links for AI, small business, writing, and personal growth." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://zainadtani.com/resources" />
      </Helmet>


      <main className="mx-auto max-w-6xl px-4 pb-24 pt-4">
        <div className="bubble p-6 md:p-8">
          <h1 className="text-[40px] leading-none text-[#0A0F1A] md:text-[56px]">Resources</h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#0A0F1A]/70">
            Tools, guides, and finds I actually use or recommend. Newest first.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#447BBE]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools, guides, or finds"
                aria-label="Search resources"
                className="w-full rounded-full border border-[#447BBE]/20 bg-[#F7F4E8] py-3 pl-11 pr-4 font-sans text-[16px] text-[#0A0F1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#447BBE]"
              />
            </div>
            <p className="shrink-0 font-sans text-[14px] font-semibold text-[#0A0F1A]/70">{shown.length} resources</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {shown.map((post, i) => (
            <article key={post.title} className={`bubble flex flex-col p-6 ${i === 0 ? "md:col-span-2" : ""}`}>
              <p className="font-sans text-[13px] text-[#D97706]">
                {post.category}
              </p>
              <h2 className="mt-2 text-[28px] leading-tight text-[#0A0F1A]">{post.title}</h2>
              <p className="mt-2 flex-1 text-[16px] leading-relaxed text-[#0A0F1A]/75">{post.text}</p>
              <p className="mt-4">
                {post.link.external ? (
                  <a href={post.link.to} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#447BBE] underline underline-offset-4">
                    {post.link.label}
                  </a>
                ) : (
                  <Link to={post.link.to} className="font-semibold text-[#447BBE] underline underline-offset-4">
                    {post.link.label}
                  </Link>
                )}
              </p>
            </article>
          ))}
        </div>
        {shown.length === 0 && (
          <p className="bubble mt-4 p-6 text-[#0A0F1A]">No matches. Try a shorter word.</p>
        )}

        <p className="mt-8 text-[13px] text-[#0A0F1A]/60">
          Some finds first seen on{" "}
          <a href="https://nicksaraev.com/resources" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            nicksaraev.com/resources
          </a>
          .
        </p>
      </main>
    </div>
  );
}
