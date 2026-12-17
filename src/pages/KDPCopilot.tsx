import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { KdpSignIn } from "@/components/kdp/KdpSignIn";
import { callWritingAssistant, useKdpAccess } from "@/components/kdp/useKdpAccess";
import { supabase } from "@/integrations/supabase/client";

const inputClass = "w-full bg-[#0A0F1A] border border-[#2C4A73] focus:border-[#447BBE] focus:outline-none rounded-[10px] px-4 py-3 text-[16px] text-white placeholder:text-white/50 transition-colors font-sans";
const labelClass = "block text-[13px] font-bold text-[#E9E4A6] mb-1.5 tracking-widest";

export default function KDPCopilot() {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [genre, setGenre] = useState("nonfiction");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const { access, setAccess, email } = useKdpAccess();

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setResult(null);
    setError("");

    const prompt = `You are a KDP publishing expert. Generate a complete Amazon KDP Launch Kit for the following book.

Book Topic: ${topic}
Target Audience: ${audience || "general readers"}
Genre: ${genre}

Return ONLY valid JSON (no markdown, no backticks, no explanation) in this exact structure:
{
  "titles": [
    {"title": "...", "subtitle": "..."},
    {"title": "...", "subtitle": "..."},
    {"title": "...", "subtitle": "..."},
    {"title": "...", "subtitle": "..."},
    {"title": "...", "subtitle": "..."}
  ],
  "description": "A 200-250 word Amazon book description that starts with a hook and ends with a strong call to action.",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5", "keyword6", "keyword7"],
  "categories": [
    {"path": "Books > Category > Subcategory", "reason": "why this fits"},
    {"path": "Books > Category > Subcategory", "reason": "why this fits"},
    {"path": "Books > Category > Subcategory", "reason": "why this fits"},
    {"path": "Books > Category > Subcategory", "reason": "why this fits"},
    {"path": "Books > Category > Subcategory", "reason": "why this fits"},
    {"path": "Books > Category > Subcategory", "reason": "why this fits"},
    {"path": "Books > Category > Subcategory", "reason": "why this fits"}
  ],
  "backCover": "A 100-120 word back cover blurb that hooks the reader emotionally and ends with a call to action.",
  "pricingTip": "A one-sentence pricing recommendation for this book on Amazon."
}`;

    try {
      const { data: auth } = await supabase.auth.getSession();
      if (!auth.session) {
        setAccess("signedOut");
        setLoading(false);
        return;
      }
      const response = await callWritingAssistant(auth.session.access_token, {
        model: "claude-sonnet-5-5",
        max_tokens: 4000,
        messages: [{ role: "user", content: prompt }],
      });
      if (response.status === 401 || response.status === 403) {
        setAccess(response.status === 401 ? "signedOut" : "notMember");
        setLoading(false);
        return;
      }
      const data = await response.json();
      console.log("[KDP] proxy status", response.status, "data", data);
      if (!response.ok) {
        const msg = data?.error?.message || data?.error || `HTTP ${response.status}`;
        throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
      }
      const text = data.content?.find((b: any) => b.type === "text")?.text || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
    } catch (e: any) {
      console.error("[KDP] generate error", e);
      setError(e?.message || "Something went wrong. Try again.");
    }
    setLoading(false);
  };

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  };

  const buildFullKit = () => {
    if (!result) return "";
    const titles = result.titles?.map((t: any, i: number) => `${i + 1}. ${t.title}: ${t.subtitle}`).join("\n") || "";
    const keywords = result.keywords?.join(", ") || "";
    const categories = result.categories?.map((c: any, i: number) => `${i + 1}. ${c.path}\n   Why: ${c.reason}`).join("\n") || "";
    return `KDP LAUNCH KIT
==================

TITLE OPTIONS
-------------
${titles}

AMAZON DESCRIPTION
------------------
${result.description || ""}

7 KDP KEYWORDS
--------------
${keywords}

AMAZON CATEGORIES
-----------------
${categories}

BACK COVER BLURB
----------------
${result.backCover || ""}

PRICING TIP
-----------
${result.pricingTip || ""}
`;
  };

  const CopyBtn = ({ text, id }: { text: string; id: string }) => (
    <button
      onClick={() => copyText(text, id)}
      className="text-[11px] px-3 py-1 rounded-md border border-[#2C4A73] transition-all"
      style={{
        background: copied === id ? "#447BBE" : "transparent",
        color: copied === id ? "#fff" : "rgba(255,255,255,0.5)",
      }}
    >
      {copied === id ? "✓ Copied" : "Copy"}
    </button>
  );

  return (
    <div className="motion-page min-h-screen bg-[#0A0F1A] text-white pb-20">
      <Helmet>
        <title>KDP Niche Finder | Zain Adtani</title>
        <meta name="description" content="AI-powered Amazon launch kit generator." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Header */}
      <div className="border-b border-[#2C4A73] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="shrink-0 w-9 h-9 bg-[#DD5013] rounded-lg flex items-center justify-center text-lg">📚</div>
          <div>
            <div className="font-extrabold text-[17px] leading-tight">KDP Niche Finder</div>
            <div className="text-[12px] text-white/50">AI-powered Amazon launch kit generator</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="text-[12px] text-white/70 hover:text-white transition-colors whitespace-nowrap"
          >
            🌐 Visit Zain's Main Site
          </Link>
          <Link
            to="/connect"
            className="text-[12px] font-bold bg-[#DD5013] hover:bg-[#DD5013]/90 text-white px-3 py-2 rounded-lg whitespace-nowrap transition-colors"
          >
            💼 Want Extra Income?
          </Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-8 text-center text-[15px] text-white/60 leading-relaxed">
        Drop your book idea below and get a full Amazon launch kit in seconds. Titles, keywords, description, categories, and back cover. All done for you. 🚀
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-8">

        {access !== "member" && <KdpSignIn access={access} email={email} />}

        {/* Input Card */}
        {access === "member" && <div className="bg-[#0E1628] border border-[#2C4A73] rounded-2xl p-6 mb-8">
          <div className="mb-4">
            <label className={labelClass}>BOOK TOPIC OR IDEA *</label>
            <textarea
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder="e.g. Morning routines for busy parents who want to reduce anxiety and start the day with clarity"
              rows={3}
              className={inputClass}
              style={{ resize: "vertical" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div>
              <label className={labelClass}>TARGET READER</label>
              <input
                value={audience}
                onChange={e => setAudience(e.target.value)}
                placeholder="e.g. First-time authors, side hustlers"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>GENRE</label>
              <select
                value={genre}
                onChange={e => setGenre(e.target.value)}
                className={inputClass}
              >
                <option value="nonfiction">Non-Fiction</option>
                <option value="selfhelp">Self-Help</option>
                <option value="business">Business</option>
                <option value="fiction">Fiction</option>
                <option value="children">Children's</option>
                <option value="memoir">Memoir</option>
              </select>
            </div>
          </div>

          <button
            onClick={generate}
            disabled={loading || !topic.trim()}
            className={`w-full py-4 rounded-xl font-extrabold text-[15px] tracking-wide text-white transition-all btn-shine ${topic.trim() && !loading ? "btn-glow" : ""}`}
            style={{
              background: topic.trim() && !loading ? "#DD5013" : "rgba(221,80,19,0.35)",
              cursor: topic.trim() && !loading ? "pointer" : "not-allowed",
            }}
          >
            {loading ? "⚡ Generating your launch kit..." : "🚀 Generate My KDP Launch Kit"}
          </button>
        </div>}

        {error && (
          <div className="bg-[#0E1628] border border-[#DD5013] rounded-2xl px-6 py-6 mb-6 text-center">
            <div className="text-[16px] text-white/90 mb-4 leading-relaxed">
              🛠️ The tool is taking a quick break. Text Zain directly and he'll get you sorted.
            </div>
            <a
              href="sms:+18176068684"
              className="inline-block w-full sm:w-auto px-6 py-3 rounded-xl font-extrabold text-[15px] text-white bg-[#DD5013] hover:bg-[#DD5013]/90 transition-colors"
            >
              📱 Text Zain
            </a>
            <div className="mt-3">
              <a
                href="https://calendly.com/zkadtani"
                className="text-[13px] text-white/60 hover:text-white transition-colors"
              >
                Or book a call →
              </a>
            </div>
          </div>
        )}

        {/* Results */}
        {access === "member" && result && (
          <div className="space-y-5">

            {/* Titles */}
            <div className="bg-[#0E1628] border border-[#447BBE] rounded-2xl p-5">
              <div className="text-[13px] font-bold tracking-[0.2em] text-[#447BBE] mb-4">5 TITLE + SUBTITLE OPTIONS</div>
              {result.titles?.map((t: any, i: number) => (
                <div key={i} className="bg-[#0A0F1A] rounded-lg px-4 py-3 mb-2 flex justify-between items-start gap-3">
                  <div>
                    <div className="font-bold text-[16px]">{t.title}</div>
                    <div className="text-[15px] text-white/60 mt-0.5">{t.subtitle}</div>
                  </div>
                  <CopyBtn text={`${t.title}: ${t.subtitle}`} id={`title-${i}`} />
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-[#0E1628] border border-[#D97706] rounded-2xl p-5">
              <div className="text-[13px] font-bold tracking-[0.2em] text-[#D97706] mb-3">AMAZON BOOK DESCRIPTION</div>
              <p className="text-[16px] text-white/85 mb-3" style={{ lineHeight: 1.8 }}>{result.description}</p>
              <CopyBtn text={result.description} id="desc" />
            </div>

            {/* Keywords */}
            <div className="bg-[#0E1628] border border-[#447BBE] rounded-2xl p-5">
              <div className="text-[13px] font-bold tracking-[0.2em] text-[#447BBE] mb-3">7 KDP KEYWORDS</div>
              <div className="flex flex-wrap gap-2 mb-3">
                {result.keywords?.map((k: string, i: number) => (
                  <span key={i} className="bg-[#0A0F1A] border border-[#2C4A73] text-[#E9E4A6] text-[14px] px-3 py-1 rounded-lg">{k}</span>
                ))}
              </div>
              <CopyBtn text={result.keywords?.join(", ")} id="keywords" />
            </div>

            {/* Categories */}
            <div className="bg-[#0E1628] border border-[#DD5013] rounded-2xl p-5">
              <div className="text-[13px] font-bold tracking-[0.2em] text-[#DD5013] mb-3">7 AMAZON CATEGORIES</div>
              {result.categories?.map((c: any, i: number) => (
                <div key={i} className="bg-[#0A0F1A] rounded-lg px-4 py-3 mb-2">
                  <div className="font-semibold text-[15px]">{c.path}</div>
                  <div className="text-[14px] text-white/55 mt-0.5">{c.reason}</div>
                </div>
              ))}
            </div>

            {/* Back Cover */}
            <div className="bg-[#0E1628] border border-[#E9E4A6] rounded-2xl p-5">
              <div className="text-[13px] font-bold tracking-[0.2em] text-[#E9E4A6] mb-3">BACK COVER BLURB</div>
              <p className="text-[16px] text-white/85 mb-3" style={{ lineHeight: 1.8 }}>{result.backCover}</p>
              <CopyBtn text={result.backCover} id="blurb" />
            </div>

            {/* Pricing Tip */}
            {result.pricingTip && (
              <div className="bg-[#447BBE]/10 border border-[#447BBE] rounded-xl px-5 py-4 flex gap-3 items-start">
                <span>💡</span>
                <span className="text-[16px] text-[#E9E4A6]">{result.pricingTip}</span>
              </div>
            )}

            {/* Copy Full Launch Kit */}
            <button
              onClick={() => copyText(buildFullKit(), "full-kit")}
              className="w-full py-4 rounded-xl font-extrabold text-[15px] tracking-wide text-white transition-all"
              style={{ background: copied === "full-kit" ? "#447BBE" : "#DD5013" }}
            >
              {copied === "full-kit" ? "✓ Full Launch Kit Copied" : "📋 Copy Full Launch Kit"}
            </button>

          </div>
        )}

        {access === "member" && !result && !loading && (
          <div className="text-center py-16 text-white/70">
            <div className="text-5xl mb-4">📖</div>
            <div className="text-[16px]">Enter your book idea above to get your full KDP launch kit.</div>
          </div>
        )}
      </div>

      <div className="text-center mt-16 text-[14px] text-white/75">
        Want to build something like this for your business? →{" "}
        <Link to="/connect" className="underline hover:text-white">Connect</Link>
        {" · "}
        <Link to="/services#book-publishing" className="underline hover:text-white">Publishing help</Link>
        {" · "}
        <Link to="/#books" className="underline hover:text-white">My books</Link>
      </div>
      <div className="text-center mt-3 text-[11px] text-white/20">
        KDP Niche Finder · Zain Adtani · Adtani Education Ventures LLC
      </div>
    </div>
  );
}
