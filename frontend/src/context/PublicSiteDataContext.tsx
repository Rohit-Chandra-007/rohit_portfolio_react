import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";
import { fallbackAbout, fallbackBlogs, fallbackProjects, fallbackSkills } from "../data/fallback";
import type { About, Blog, Project, SkillGroups } from "../types";
import { api } from "../api/client";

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
  const [data, setData] = useState<PublicSiteData>(initialData ?? getBrowserInitialData());

  useEffect(() => {
    // Dynamically fetch from backend on mount so the connection between components isn't broken
    Promise.all([
      api.getAbout(),
      api.getBlogs(),
      api.getProjects(),
      api.getSkills(),
    ]).then(([about, blogs, projects, skills]) => {
      setData({ about, blogs, projects, skills });
    }).catch(console.error);
  }, []);

  return (
    <PublicSiteDataContext.Provider value={data}>
      {children}
    </PublicSiteDataContext.Provider>
  );
}

export function usePublicSiteData() {
  return useContext(PublicSiteDataContext);
}

export { defaultPublicSiteData };
