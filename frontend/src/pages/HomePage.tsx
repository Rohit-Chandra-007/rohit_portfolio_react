import { useEffect, useState } from "react";
import { BlogCard } from "../components/BlogCard";
import { PageTransition } from "../components/PageTransition";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { HeroSection } from "../components/sections/HeroSection";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import type { About, Blog, Project } from "../types";

export function HomePage() {
  const initialData = usePublicSiteData();
  const [about, setAbout] = useState<About | null>(initialData.about);
  const [projects, setProjects] = useState<Project[]>(initialData.projects.slice(0, 3));
  const [blogs, setBlogs] = useState<Blog[]>(initialData.blogs.slice(0, 2));

  useEffect(() => {
    void api.getAbout().then(setAbout).catch(() => undefined);
    void api.getProjects().then((data) => setProjects(data.slice(0, 3))).catch(() => undefined);
    void api.getBlogs().then((data) => setBlogs(data.slice(0, 2))).catch(() => undefined);
  }, []);

  if (!about) return null;

  return (
    <PageTransition>
      <SEO title="Home" description="Backend-focused developer portfolio home page." canonicalPath="/" />
      <HeroSection about={about} />
      <section className="py-14">
        <SectionHeading eyebrow="Selected work" title="Projects built around reliable systems and practical interfaces." />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>
      <section className="py-14">
        <SectionHeading eyebrow="Writing" title="Engineering notes on APIs, delivery, and maintainable product systems." />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}
        </div>
      </section>
    </PageTransition>
  );
}
