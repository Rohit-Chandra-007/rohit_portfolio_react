import { useEffect, useState } from "react";
import { PageTransition } from "../components/PageTransition";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import type { Project } from "../types";

export function ProjectsPage() {
  const initialData = usePublicSiteData();
  const [projects, setProjects] = useState<Project[]>(initialData.projects);

  useEffect(() => {
    void api.getProjects().then(setProjects).catch(() => undefined);
  }, []);

  return (
    <PageTransition>
      <SEO title="Projects" description="Dynamic portfolio projects fetched from the backend API." canonicalPath="/projects" />
      <section className="py-16">
        <SectionHeading eyebrow="Projects" title="Portfolio work fetched from the Laravel API." />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>
    </PageTransition>
  );
}
