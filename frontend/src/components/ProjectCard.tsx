import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article data-reveal className="terminal-card">
      <div className="terminal-card__top">
        <div>
          <h3 className="font-mono text-[2rem] font-semibold leading-tight text-[#f4f1eb]">{project.title}</h3>
          <p className="mt-3 max-w-xs text-base leading-7 text-[#b8b8b8]">{project.summary}</p>
        </div>
        <ArrowUpRight className="text-[#f4f1b5]" size={30} />
      </div>
      <img className="terminal-card__image" src={project.image_urls?.[0]} alt={project.title} />
      <div className="terminal-card__meta">
        <div className="flex flex-wrap gap-2">
          {project.tech_stack.map((item) => (
            <span key={item} className="border border-white/10 px-2 py-1 text-xs uppercase tracking-[0.2em] text-[#a9a9a9]">
              {item}
            </span>
          ))}
        </div>
        <Link to={`/projects/${project.slug}`} className="mt-5 inline-flex text-sm font-semibold text-[#f4f1b5]">
          Open case study
        </Link>
      </div>
    </article>
  );
}
