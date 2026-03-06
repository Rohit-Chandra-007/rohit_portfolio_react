import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PageTransition } from "../components/PageTransition";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import type { Project } from "../types";

export function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const initialData = usePublicSiteData();
  const initialProject = initialData.projects.find((entry) => entry.slug === slug) ?? null;
  const [project, setProject] = useState<Project | null>(initialProject);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const seededProject = initialData.projects.find((entry) => entry.slug === slug) ?? null;
    setProject(seededProject);
    setNotFound(false);

    void api.getProject(slug).then(setProject).catch(() => {
      if (!seededProject) {
        setNotFound(true);
      }
    });
  }, [initialData.projects, slug]);

  if (notFound) {
    return (
      <PageTransition>
        <SEO title="Project Not Found" description="The requested portfolio project could not be found." canonicalPath={`/projects/${slug}`} />
        <section className="py-16">
          <h1 className="font-display text-4xl font-bold text-white">Project not found</h1>
          <p className="mt-4 max-w-2xl text-slate-300">The requested project does not exist or is no longer published.</p>
        </section>
      </PageTransition>
    );
  }

  if (!project) return null;

  return (
    <PageTransition>
      <SEO title={project.title} description={project.summary} canonicalPath={`/projects/${project.slug}`} />
      <section className="py-16">
        <img src={project.image_urls?.[0]} alt={project.title} className="h-[340px] w-full rounded-[32px] object-cover" />
        <h1 className="mt-8 font-display text-4xl font-bold text-white">{project.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.tech_stack.map((tech) => <span key={tech} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white">{tech}</span>)}
        </div>
      </section>
    </PageTransition>
  );
}
