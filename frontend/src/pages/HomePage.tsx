import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { ContactForm } from "../components/ContactForm";
import { PageTransition } from "../components/PageTransition";
import { ProjectCard } from "../components/ProjectCard";
import { SEO } from "../components/SEO";
import { LineNumbers } from "../components/LineNumbers";
import { SectionComment } from "../components/SectionComment";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import { useGsapReveal } from "../hooks/useGsapReveal";
import { motion } from "framer-motion";
import type { About, Project, Skill } from "../types";

const focusAreas = [
  {
    title: "Backend Architecture",
    items: ["REST API Design", "Database Optimization", "Event-Driven Systems", "Middleware Pipelines", "Auth & RBAC", "Cron Jobs & Background Tasks"],
  },
  {
    title: "Real-Time & Communications",
    items: ["WebSockets integration", "Laravel Echo & Pusher", "Multi-channel notifications", "Telegram Bot API", "Mail & SMS pipelines"],
  },
  {
    title: "External Integrations",
    items: ["Stripe payments", "PayPal integration", "M-Pesa workflows", "Twilio SMS", "Third-party Webhook processing"],
  },
];

export function HomePage() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const initialData = usePublicSiteData();
  const [about, setAbout] = useState<About | null>(initialData.about);
  const [projects, setProjects] = useState<Project[]>(initialData.projects.slice(0, 4));
  const [skills, setSkills] = useState<Record<string, Skill[]>>(initialData.skills);

  useGsapReveal(scopeRef, [projects.length, Object.keys(skills).length]);

  useEffect(() => {
    void api.getAbout().then(setAbout).catch(() => undefined);
    void api.getProjects().then((data) => setProjects(data.slice(0, 4))).catch(() => undefined);
    void api.getSkills().then(setSkills).catch(() => undefined);
  }, []);

  if (!about) return null;

  return (
    <PageTransition>
      <SEO title="Home" description="Rohit Chandra Portfolio." canonicalPath="/" />
      <div className="flex w-full">
        <LineNumbers count={200} />

        <main ref={scopeRef} className="flex-1 px-8 py-10 md:px-16 overflow-hidden max-w-5xl">

          {/* HERO */}
          <section id="hero" data-reveal className="mb-40 pt-10">
            <SectionComment label="Hero section" />

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, staggerChildren: 0.2 }}
              className="mt-8 hero-giant-text flex flex-col gap-2"
            >
              <motion.span>Backend</motion.span>
              <motion.span>Systems</motion.span>
              <motion.span className="text-[#a5a5a5]">Engineer</motion.span>
            </motion.h1>

            <p className="mt-12 max-w-2xl font-mono text-base leading-relaxed text-[#b6b6b6]">
              I design and build scalable backend systems, real-time workflows, and production-grade APIs.
            </p>
          </section>

          {/* WORK / PROJECTS */}
          <section id="projects" data-reveal className="mb-40">
            <SectionComment label="Featured work" />

            <div className="mt-12 grid gap-10 md:grid-cols-2">
              {projects.map((project, idx) => (
                <Link to={`/projects/${project.slug}`} key={project.id} className="block group">
                  <div className="flex items-center justify-between bg-[#151515] p-6 border border-white/5 group-hover:bg-[#1a1a1a] transition-colors">
                    <h3 className="font-mono text-lg font-bold text-white">{project.title}</h3>
                    <span className="text-[#a5a5a5] group-hover:text-white transition-colors">→</span>
                  </div>
                  <div className="h-[280px] bg-[#111] overflow-hidden">
                    <img
                      src={project.image_urls?.[0] ?? "/placeholder.png"}
                      alt={project.title}
                      className="w-full h-full object-cover grid-card-hover"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ABOUT ME */}
          <section id="about" data-reveal className="mb-40 relative">
            <div className="terminal-since-watermark">
              ///////////////////////////////// SINCE 2013 /////////////////////////////////
            </div>

            <div className="relative z-10 pt-20">
              <SectionComment label="About me section" />

              <div className="mt-8 grid gap-16 md:grid-cols-[1.5fr_1fr]">
                <div>
                  <h2 className="font-sans text-5xl font-bold tracking-tight text-white mb-8 leading-tight">
                    Inside My<br />Engineering Core
                  </h2>
                  <p className="font-mono text-[0.95rem] leading-relaxed text-[#b6b6b6]">
                    I design and build <span className="text-[#f4f1eb] bg-[#222] px-1">scalable backend systems, real-time workflows, and production-grade APIs</span>. My focus is on system design, database performance, and reliable integrations — the plumbing that keeps large systems running.<br /><br />
                    Currently working on high-volume logistics systems, payment integrations, and real-time notification pipelines.
                  </p>
                </div>

                <div className="flex flex-col">
                  <img src={about.avatar_url ?? "/avatar-dev.svg"} alt="About me portrait" className="w-full h-auto border border-white/5 object-cover grayscale" />
                  <div className="flex items-center gap-4 bg-[#151515] p-5 border-x border-b border-white/5 justify-center">
                    <span className="font-mono text-sm text-[#7f7f7f]">Follow me:</span>
                    <strong className="text-white hover:text-gray-300">f</strong>
                    <strong className="text-white hover:text-gray-300">x</strong>
                    <strong className="text-white hover:text-gray-300">ig</strong>
                  </div>
                </div>
              </div>

              <div className="mt-20">
                <SectionComment label="In a previous life" />
                <div className="mt-10 flex flex-col divide-y divide-[#222]">
                  {about.timeline?.length ? about.timeline.map((item) => (
                    <div key={item.period + item.title} className="grid grid-cols-[120px_1fr_1fr] gap-8 py-8 items-start font-mono text-sm">
                      <span className="text-[#f4f1b5] font-bold">{item.period}</span>
                      <strong className="text-white text-base leading-tight">{item.title}</strong>
                      <span className="text-[#a5a5a5]">{item.description}</span>
                    </div>
                  )) : (
                    <>
                      <div className="grid grid-cols-[120px_1fr_1fr] gap-8 py-8 items-start font-mono text-sm">
                        <span className="text-[#f4f1b5] font-bold">Dec 2025 - Present</span>
                        <strong className="text-white text-base leading-tight">Software Engineer Intern<br /><span className="text-[#7f7f7f] text-sm font-normal">Networsys Technologies LLP</span></strong>
                        <span className="text-[#a5a5a5]">Engineered a multi-role logistics system handling 500+ deliveries/day. Integrated Stripe, PayPal, and M-Pesa.</span>
                      </div>
                      <div className="grid grid-cols-[120px_1fr_1fr] gap-8 py-8 items-start font-mono text-sm">
                        <span className="text-[#f4f1b5] font-bold">Sept 2024 - Sept 2025</span>
                        <strong className="text-white text-base leading-tight">Software Engineer Intern<br /><span className="text-[#7f7f7f] text-sm font-normal">Basix Education Pvt Ltd</span></strong>
                        <span className="text-[#a5a5a5]">Developed REST APIs for student and staff management systems. Implemented validation and error handling.</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* WHAT I DO */}
          <section id="systems" data-reveal className="mb-40">
            <SectionComment label="What I do" />

            <div className="mt-12 space-y-20">
              {focusAreas.map((service, index) => (
                <div key={service.title}>
                  <h3 className="text-3xl font-bold font-sans text-white mb-8 tracking-tight">
                    {index + 1}. {service.title}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8">
                    {service.items.map((item) => (
                      <div key={item} className="flex gap-3 font-mono text-sm text-[#b6b6b6]">
                        <span className="text-[#555]">•</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* TECH STACK / SKILLS */}
          <section id="skills" data-reveal className="mb-40">
            <SectionComment label="Tech stack" />
            <h2 className="terminal-section-title mt-5">Tools & Technologies</h2>
            <div className="mt-10 terminal-skill-grid">
              {Object.entries(skills).flatMap(([category, items]) =>
                items.slice(0, 4).map((skill) => (
                  <div key={`${category}-${skill.id}`} className="terminal-skill-card hover:bg-[#151515] transition-colors">
                    <span className="terminal-skill-card__category">{category}</span>
                    <h3 className="text-white">{skill.name}</h3>
                    <strong>{skill.proficiency}%</strong>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* GITHUB STATS */}
          <section id="github" data-reveal className="mb-40">
            <SectionComment label="GitHub Stats" />
            <h2 className="terminal-section-title mt-5">Open Source Activity</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <img src="https://github-readme-stats.vercel.app/api?username=Rohit-Chandra-007&show_icons=true&theme=tokyonight&cache_seconds=1800" alt="GitHub Stats" className="w-full rounded-xl border border-white/5 bg-[#151515]" />
              <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=Rohit-Chandra-007&layout=compact&theme=tokyonight&cache_seconds=1800" alt="Top Languages" className="w-full rounded-xl border border-white/5 bg-[#151515]" />
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact-me" data-reveal className="mb-20">
            <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
              <div>
                <SectionComment label="Get in touch" />
                <h2 className="terminal-section-title mt-5">Let's work together.</h2>
              </div>
              <div className="terminal-contact-shell border border-white/5 p-8 bg-[#151515]">
                <ContactForm />
              </div>
            </div>
          </section>

        </main>
      </div>
    </PageTransition>
  );
}
