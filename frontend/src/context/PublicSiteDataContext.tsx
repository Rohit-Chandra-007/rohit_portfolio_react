import type { ReactNode } from "react";
import { createContext, useContext } from "react";
import { fallbackAbout, fallbackBlogs, fallbackProjects, fallbackSkills } from "../data/fallback";
import type { About, Blog, Project, SkillGroups } from "../types";

export type PublicSiteData = {
  about: About;
  blogs: Blog[];
  projects: Project[];
  skills: SkillGroups;
};

const defaultPublicSiteData: PublicSiteData = {
  about: fallbackAbout,
  blogs: fallbackBlogs,
  projects: fallbackProjects,
  skills: fallbackSkills,
};

const PublicSiteDataContext = createContext<PublicSiteData>(defaultPublicSiteData);

function getBrowserInitialData(): PublicSiteData {
  if (typeof window === "undefined" || !window.__PUBLIC_SITE_DATA__) {
    return defaultPublicSiteData;
  }

  return window.__PUBLIC_SITE_DATA__;
}

export function PublicSiteDataProvider({
  children,
  initialData,
}: {
  children: ReactNode;
  initialData?: PublicSiteData;
}) {
  return (
    <PublicSiteDataContext.Provider value={initialData ?? getBrowserInitialData()}>
      {children}
    </PublicSiteDataContext.Provider>
  );
}

export function usePublicSiteData() {
  return useContext(PublicSiteDataContext);
}

export { defaultPublicSiteData };
