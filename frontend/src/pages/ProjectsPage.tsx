import { useEffect, useRef, useState } from "react";
import { PageTransition } from "../components/PageTransition";
import { ProjectCard } from "../components/ProjectCard";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import { useGsapReveal } from "../hooks/useGsapReveal";
import type { Project } from "../types";

export function ProjectsPage() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const initialData = usePublicSiteData();
  const [projects, setProjects] = useState<Project[]>(initialData.projects);

  useGsapReveal(scopeRef, [projects.length]);

  useEffect(() => {
    void api.getProjects().then(setProjects).catch(() => undefined);
  }, []);

  return (
    <PageTransition>
      <SEO title="Projects" description="Backend and integration projects drawn from Rohit's engineering work." canonicalPath="/projects" />
      <section ref={scopeRef} className="space-y-10 px-5 py-10 md:px-12">
        <div data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- Projects index --&gt;</p>
          <h1 className="terminal-section-title mt-5">Projects built around APIs, schema design, real-time workflows, and dependable integrations.</h1>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>
    </PageTransition>
  );
}
