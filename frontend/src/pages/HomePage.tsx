import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BlogCard } from "../components/BlogCard";
import { ContactForm } from "../components/ContactForm";
import { PageTransition } from "../components/PageTransition";
import { ProjectCard } from "../components/ProjectCard";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import { useGsapReveal } from "../hooks/useGsapReveal";
import type { About, Blog, Project, Skill } from "../types";

const services = [
  {
    title: "UI/UX Design",
    items: ["Wireframes & mockups", "Interactive prototypes", "Design systems & style guides", "UX research and audits"],
  },
  {
    title: "Front-End Development",
    items: ["HTML5 / CSS3 / JavaScript", "React product interfaces", "Responsive layout systems", "Animation and interaction polish"],
  },
  {
    title: "Design to Code",
    items: ["Component architecture", "Accessible frontends", "CMS-backed portfolio systems", "Performance-aware builds"],
  },
];

const awards = [
  { year: "2024", title: "Design System Lead", detail: "Scaled a shared component system across three product teams." },
  { year: "2023", title: "Best Launch Experience", detail: "Led a premium campaign build that lifted signups by 31%." },
  { year: "2022", title: "Interaction Craft Award", detail: "Recognized for turning product complexity into intuitive flows." },
];

const testimonial = {
  quote: "Rohit consistently turns fuzzy product requirements into interfaces that feel obvious from day one. He combines design clarity with front-end discipline.",
  role: "Product Lead, Studio Partner",
};

export function HomePage() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const initialData = usePublicSiteData();
  const [about, setAbout] = useState<About | null>(initialData.about);
  const [projects, setProjects] = useState<Project[]>(initialData.projects.slice(0, 3));
  const [blogs, setBlogs] = useState<Blog[]>(initialData.blogs.slice(0, 2));
  const [skills, setSkills] = useState<Record<string, Skill[]>>(initialData.skills);

  useGsapReveal(scopeRef, [projects.length, blogs.length, Object.keys(skills).length]);

  useEffect(() => {
    void api.getAbout().then(setAbout).catch(() => undefined);
    void api.getProjects().then((data) => setProjects(data.slice(0, 3))).catch(() => undefined);
    void api.getBlogs().then((data) => setBlogs(data.slice(0, 2))).catch(() => undefined);
    void api.getSkills().then(setSkills).catch(() => undefined);
  }, []);

  if (!about) return null;

  function scrollToContact() {
    document.getElementById("contact-me")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <PageTransition>
      <SEO title="Home" description="Backend-focused developer portfolio home page." canonicalPath="/" />
      <main ref={scopeRef} className="space-y-24 px-5 py-10 md:px-12">
        <section id="hero" data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- Hero section --&gt;</p>
          <div className="mt-10 grid gap-10 xl:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h1 className="terminal-display">
                Creative
                <br />
                Digital
                <br />
                Designer
              </h1>
              <p className="mt-8 max-w-4xl font-mono text-[1.1rem] leading-[1.7] text-[#b6b6b6]">
                {about.subheadline}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/projects" className="terminal-button terminal-button--solid">View all works</Link>
                <button type="button" className="terminal-button" onClick={scrollToContact}>Schedule a call <span>→</span></button>
              </div>
            </div>
            <div className="terminal-image-panel">
              <img src={about.avatar_url ?? "/avatar-dev.svg"} alt="Developer portrait" className="h-full w-full object-cover" />
            </div>
          </div>
        </section>

        <section id="work" data-reveal className="terminal-sheet">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="terminal-comment">&lt;!-- Featured work --&gt;</p>
              <h2 className="terminal-section-title mt-4">Selected builds for ambitious brands and product teams.</h2>
            </div>
            <Link to="/projects" className="terminal-button terminal-button--solid">View all works</Link>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <section id="about-me" data-reveal className="terminal-sheet">
          <div className="terminal-since">SINCE 2019</div>
          <div className="mt-10 grid gap-10 xl:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="terminal-comment">&lt;!-- About me section --&gt;</p>
              <h2 className="terminal-section-title mt-5">Inside my creative core.</h2>
              <p className="mt-8 max-w-4xl font-mono text-[1.08rem] leading-[1.7] text-[#b6b6b6]">{about.bio}</p>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {about.stats?.map((stat) => (
                  <div key={stat.label} className="terminal-stat">
                    <span className="terminal-stat__label">{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>
            </div>
            <div className="terminal-image-panel">
              <img src={about.avatar_url ?? "/avatar-dev.svg"} alt="Developer portrait" className="h-full w-full object-cover" />
            </div>
          </div>
        </section>

        <section id="what-i-do" data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- What I do --&gt;</p>
          <h2 className="terminal-section-title mt-5">What I do.</h2>
          <div className="mt-10 space-y-12">
            {services.map((service, index) => (
              <div key={service.title} className="terminal-service">
                <div className="terminal-service__title">{index + 1}. {service.title}</div>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {service.items.map((item) => (
                    <div key={item} className="terminal-bullet">
                      <span>•</span>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="tech-stack" data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- My tech stack --&gt;</p>
          <h2 className="terminal-section-title mt-5">Tools I reach for repeatedly.</h2>
          <div className="mt-10 terminal-skill-grid">
            {Object.entries(skills).flatMap(([category, items]) =>
              items.slice(0, 4).map((skill) => (
                <div key={`${category}-${skill.id}`} className="terminal-skill-card">
                  <span className="terminal-skill-card__category">{category}</span>
                  <h3>{skill.name}</h3>
                  <strong>{skill.proficiency}%</strong>
                </div>
              ))
            )}
          </div>
        </section>

        <section id="awards" data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- Achievements & awards --&gt;</p>
          <h2 className="terminal-section-title mt-5">Achievements that came from consistent delivery.</h2>
          <div className="mt-10 space-y-6">
            {awards.map((award) => (
              <div key={award.year + award.title} className="terminal-award-row">
                <span className="terminal-award-row__year">{award.year}</span>
                <strong>{award.title}</strong>
                <p>{award.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="client-word" data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- Client's word --&gt;</p>
          <h2 className="terminal-section-title mt-5">What collaborators remember.</h2>
          <blockquote className="terminal-quote-card">
            <p>{testimonial.quote}</p>
            <cite>{testimonial.role}</cite>
          </blockquote>
        </section>

        <section id="blog" data-reveal className="terminal-sheet">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="terminal-comment">&lt;!-- Writing section --&gt;</p>
              <h2 className="terminal-section-title mt-4">Notes on APIs, delivery, and maintainable product systems.</h2>
            </div>
            <Link to="/blog" className="terminal-button">Open full archive <span>→</span></Link>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}
          </div>
        </section>

        <section id="contact-me" data-reveal className="terminal-sheet">
          <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="terminal-comment">&lt;!-- Get in touch --&gt;</p>
              <h2 className="terminal-section-title mt-5">Let's work together.</h2>
            </div>
            <div className="terminal-contact-shell">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
