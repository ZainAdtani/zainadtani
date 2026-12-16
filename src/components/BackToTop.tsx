import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

export function BackToTop() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const scrollPercent = scrollHeight > 0 ? (scrolled / scrollHeight) * 100 : 0;
      setShowBackToTop(scrollPercent > 30);
    };
    handleScroll(); // Initial check
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  };

  if (!showBackToTop) return null;

  return (
    <button
      onClick={scrollToTop}
      className="hidden sm:block fixed bottom-6 left-6 sm:bottom-5 sm:left-5 z-40 p-3 rounded-full bg-card/80 backdrop-blur-sm border-2 border-primary shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
      style={{
        left: "calc(env(safe-area-inset-left, 0px) + 1.5rem)",
        bottom: "calc(env(safe-area-inset-bottom, 0px) + 1.5rem)"
      }}
      aria-label="Back to top"
    >
      <ChevronUp className="w-5 h-5 text-primary" />
    </button>
  );
}
