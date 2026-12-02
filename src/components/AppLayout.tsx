import { SiteMotion } from "@/components/SiteMotion";
import { BackToTop } from "./BackToTop";
import { ReadingProgressBar } from "./ReadingProgressBar";
import { ScrollToHash } from "./ScrollToHash";
import { ClosingCard } from "./ClosingCard";
import { MinimalHeader } from "./home/MinimalHome";
import { Header } from "./Header";
import { AIChatWidget } from "./AIChatWidget";
import { PageNext } from "./PageNext";
import { SiteDefaults } from "./SiteDefaults";
import { SiteFooter } from "./SiteFooter";
import { useLocation } from "react-router-dom";
import { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return <LayoutShell>{children}</LayoutShell>;
}

function LayoutShell({ children }: { children: ReactNode }) {
  const pathname = useLocation().pathname;
  const isHome = pathname === "/" || pathname === "/resources";
  return (
    <>
      <SiteDefaults />
      <ScrollToHash />
      <ReadingProgressBar />
      {/* Single document scroll — no nested scroll container, so reveal effects
          and full-page rendering always see real viewport intersections. */}
      <div className="min-h-screen flex flex-col w-full bg-[#F7F4E8]">

        {isHome ? <MinimalHeader /> : <Header />}

        <main className="flex-1 w-full">{children}</main>
        <SiteMotion />

        <PageNext />
        <ClosingCard />

        <SiteFooter />
      </div>

      <BackToTop />
      <AIChatWidget />
    </>
  );
}
