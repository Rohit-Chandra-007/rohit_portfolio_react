import { useEffect, useState } from "react";
import { PageTransition } from "../components/PageTransition";
import { SectionHeading } from "../components/SectionHeading";
import { SkillPill } from "../components/SkillPill";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import type { SkillGroups } from "../types";

export function SkillsPage() {
  const initialData = usePublicSiteData();
  const [groups, setGroups] = useState<SkillGroups>(initialData.skills);

  useEffect(() => {
    void api.getSkills().then(setGroups).catch(() => undefined);
  }, []);

  return (
    <PageTransition>
      <SEO title="Skills" description="Categorized technical skill set for backend, frontend, and tools." canonicalPath="/skills" />
      <section className="py-16">
        <SectionHeading eyebrow="Capabilities" title="Backend depth, frontend fluency, and dependable delivery tooling." />
        <div className="mt-10 grid gap-8">
          {Object.entries(groups).map(([category, skills]) => (
            <section key={category}>
              <h3 className="font-display text-2xl font-semibold text-white">{category}</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {skills.map((skill) => <SkillPill key={skill.id} skill={skill} />)}
              </div>
            </section>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
