import React, { useMemo, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import { ProfileSidebar } from "../components/ProfileSidebar";
import { IndexSidebar } from "../components/IndexSidebar";
import { TopBar } from "../components/TopBar";
import { StatsBar } from "../components/StatsBar";
import { useActiveSection } from "../hooks/useActiveSection";

type SectionLink = {
  id?: string;
  label: string;
};

const sectionIndex: Record<string, SectionLink[]> = {
  "/": [
    { id: "hero", label: "Index" },
    { id: "projects", label: "Work" },
    { id: "about", label: "About me" },
    { id: "systems", label: "What I do" },
    { id: "skills", label: "Tech stack" },
    { id: "github", label: "GitHub Stats" },
    { id: "contact-me", label: "Contact me" },
  ],
  "/projects": [{ label: "Projects" }, { label: "Featured work" }],
  "/blog": [{ label: "Blog" }, { label: "Writing archive" }],
};

export function SiteLayout() {
  const { about } = usePublicSiteData();
  const location = useLocation();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement | null>(null);

  const currentIndex = useMemo(() => sectionIndex[location.pathname] ?? [{ label: "Index" }], [location.pathname]);
  const sectionIds = useMemo(() => currentIndex.map((item) => item.id).filter((id): id is string => Boolean(id)), [currentIndex]);

  const { activeSection } = useActiveSection(mainRef, sectionIds, currentIndex[0]?.id);

  function scrollToSection(id?: string) {
    if (!id || !mainRef.current) return;
    const element = mainRef.current.querySelector<HTMLElement>(`#${id}`);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function jumpToContact() {
    if (location.pathname === "/") {
      scrollToSection("contact-me");
      return;
    }
    void navigate("/#contact-me");
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[var(--page-bg)] text-[var(--text-main)] font-mono">
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <ProfileSidebar about={about} onScheduleClick={jumpToContact} />

        <main ref={mainRef} className="terminal-main flex-1 bg-[#111] terminal-scroll relative">
          <Outlet />
        </main>

        <IndexSidebar
          currentIndex={currentIndex}
          activeSection={activeSection}
          onNavClick={scrollToSection}
        />
      </div>
      <StatsBar />
    </div>
  );
}
