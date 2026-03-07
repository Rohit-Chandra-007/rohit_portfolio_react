import { useEffect, useRef, useState } from "react";
import { PageTransition } from "../components/PageTransition";
import { TimelineSection } from "../components/sections/TimelineSection";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import { useGsapReveal } from "../hooks/useGsapReveal";
import type { About } from "../types";

export function AboutPage() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const initialData = usePublicSiteData();
  const [about, setAbout] = useState<About | null>(initialData.about);

  useGsapReveal(scopeRef, [about?.headline]);

  useEffect(() => {
    void api.getAbout().then(setAbout).catch(() => undefined);
  }, []);

  if (!about) return null;

  return (
    <PageTransition>
      <SEO title="About" description="About Rohit, his backend engineering experience, and technical foundation." canonicalPath="/about" />
      <section ref={scopeRef} className="space-y-10 px-5 py-10 md:px-12">
        <div data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- About section --&gt;</p>
          <h1 className="terminal-section-title mt-5">{about.headline}</h1>
          <p className="mt-8 max-w-4xl font-mono text-[1.08rem] leading-[1.7] text-[#b6b6b6]">{about.bio}</p>
        </div>
        <div data-reveal className="grid gap-6 md:grid-cols-3">
          {about.stats?.map((stat) => (
            <div key={stat.label} className="terminal-stat">
              <span className="terminal-stat__label">{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>
        <div data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- Timeline section --&gt;</p>
          <TimelineSection timeline={about.timeline} />
        </div>
      </section>
    </PageTransition>
  );
}
