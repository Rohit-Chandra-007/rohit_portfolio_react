import type { ReactNode } from "react";
import { createContext, useContext, useEffect } from "react";

export type SEOContextValue = {
  siteName: string;
  siteUrl: string;
  setMetadata: (metadata: { title: string; description: string; canonical: string }) => void;
};

const SEOContext = createContext<SEOContextValue | undefined>(undefined);

const SITE_NAME = "Developer Portfolio";
const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "https://example.com").replace(/\/$/, "");

export function SEOProvider({
  children,
  value,
}: {
  children: ReactNode;
  value?: SEOContextValue;
}) {
  return <SEOContext.Provider value={value}>{children}</SEOContext.Provider>;
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let node = document.head.querySelector(selector);

  if (!node) {
    node = document.createElement("meta");
    document.head.appendChild(node);
  }

  Object.entries(attrs).forEach(([key, value]) => {
    node?.setAttribute(key, value);
  });
}

function upsertLink(selector: string, attrs: Record<string, string>) {
  let node = document.head.querySelector(selector);

  if (!node) {
    node = document.createElement("link");
    document.head.appendChild(node);
  }

  Object.entries(attrs).forEach(([key, value]) => {
    node?.setAttribute(key, value);
  });
}

export function SEO({
  title,
  description,
  canonicalPath,
}: {
  title: string;
  description: string;
  canonicalPath?: string;
}) {
  const context = useContext(SEOContext);
  const canonical = `${context?.siteUrl ?? SITE_URL}${canonicalPath ?? ""}`;
  const fullTitle = `${title} | ${context?.siteName ?? SITE_NAME}`;

  if (context) {
    context.setMetadata({ title: fullTitle, description, canonical });
  }

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertLink('link[rel="canonical"]', { rel: "canonical", href: canonical });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
  }, [canonical, description, fullTitle]);

  return null;
}
