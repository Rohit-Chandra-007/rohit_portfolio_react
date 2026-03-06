import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article whileHover={{ y: -8 }} className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-glow">
      <img className="h-48 w-full object-cover" src={project.image_urls?.[0]} alt={project.title} />
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{project.summary}</p>
          </div>
          <ArrowUpRight className="text-aqua" size={18} />
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tech_stack.map((item) => (
            <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200">
              {item}
            </span>
          ))}
        </div>
        <Link to={`/projects/${project.slug}`} className="inline-flex text-sm font-medium text-aqua">
          View project
        </Link>
      </div>
    </motion.article>
  );
}
