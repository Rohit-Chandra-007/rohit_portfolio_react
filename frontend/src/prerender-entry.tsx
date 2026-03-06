import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { AppProviders } from "./AppProviders";
import type { PublicSiteData } from "./context/PublicSiteDataContext";
import { defaultPublicSiteData } from "./context/PublicSiteDataContext";

type SeoMetadata = {
  title: string;
  description: string;
  canonical: string;
};

const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api";
const SITE_NAME = "Developer Portfolio";
const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "https://example.com").replace(/\/$/, "");

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export async function loadPublicSiteData(): Promise<PublicSiteData> {
  const [about, blogs, projects, skills] = await Promise.all([
    fetchJson("/about", defaultPublicSiteData.about),
    fetchJson("/blogs", defaultPublicSiteData.blogs),
    fetchJson("/projects", defaultPublicSiteData.projects),
    fetchJson("/skills", defaultPublicSiteData.skills),
  ]);

  return { about, blogs, projects, skills };
}

export function getPrerenderRoutes(data: PublicSiteData): string[] {
  return [
    "/",
    "/about",
    "/skills",
    "/projects",
    "/blog",
    "/contact",
    ...data.projects.map((project) => `/projects/${project.slug}`),
    ...data.blogs.map((blog) => `/blog/${blog.slug}`),
  ];
}

export function render(url: string, data: PublicSiteData) {
  const seo: SeoMetadata = {
    title: SITE_NAME,
    description: "Backend-focused developer portfolio built with React, TypeScript, Laravel, and TailwindCSS.",
    canonical: `${SITE_URL}${url === "/" ? "" : url}`,
  };

  const html = renderToString(
    <StaticRouter location={url}>
      <AppProviders initialData={data}>
        <App
          seoContext={{
            siteName: SITE_NAME,
            siteUrl: SITE_URL,
            setMetadata: (metadata) => {
              seo.title = metadata.title;
              seo.description = metadata.description;
              seo.canonical = metadata.canonical;
            },
          }}
        />
      </AppProviders>
    </StaticRouter>
  );

  return { html, seo, data };
}
