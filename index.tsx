import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { PortfolioHero } from "@/components/PortfolioHero";
import { PortfolioSections } from "@/components/PortfolioSections";
import { NAV_SECTIONS, PORTFOLIO } from "@/data/portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${PORTFOLIO.fullName} | Portfolio` },
      {
        name: "description",
        content:
          "Personal portfolio of Montasir Bhuiyan Miraz — BSc in CSE student, web developer, YouTube creator, and team member at Standex Ltd.",
      },
      { property: "og:title", content: `${PORTFOLIO.fullName} | Portfolio` },
      {
        property: "og:description",
        content:
          "Personal portfolio of Montasir Bhuiyan Miraz — BSc in CSE student, web developer, YouTube creator, and team member at Standex Ltd.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeSection, setActiveSection] = useState<string>(NAV_SECTIONS[0].id);

  useEffect(() => {
    const updateActive = () => {
      let current: string = NAV_SECTIONS[0].id;
      for (const item of NAV_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el && window.scrollY >= el.offsetTop - 160) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PortfolioHeader activeSection={activeSection} />
      <PortfolioHero />
      <PortfolioSections />
      <footer className="border-t border-border py-7 text-center text-sm text-muted-foreground">
        <div className="portfolio-container">
          © 2026 {PORTFOLIO.fullName} · {PORTFOLIO.location}
        </div>
      </footer>
    </div>
  );
}
