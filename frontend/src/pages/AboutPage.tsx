import { useEffect, useState } from "react";
import { PageTransition } from "../components/PageTransition";
import { SectionHeading } from "../components/SectionHeading";
import { TimelineSection } from "../components/sections/TimelineSection";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import type { About } from "../types";

export function AboutPage() {
  const initialData = usePublicSiteData();
  const [about, setAbout] = useState<About | null>(initialData.about);

  useEffect(() => {
    void api.getAbout().then(setAbout).catch(() => undefined);
  }, []);

  if (!about) return null;

  return (
    <PageTransition>
      <SEO title="About" description="About the developer, skills, and experience timeline." canonicalPath="/about" />
      <section className="py-16">
        <SectionHeading eyebrow="About" title={about.headline} body={about.bio} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {about.stats?.map((stat) => (
            <div key={stat.label} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
              <p className="mt-3 font-display text-3xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>
        <TimelineSection timeline={about.timeline} />
      </section>
    </PageTransition>
  );
}
