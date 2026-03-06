import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { About } from "../../types";
import { useTypingEffect } from "../../hooks/useTypingEffect";

const FOCUS_WORDS = ["Laravel APIs", "React dashboards", "MySQL schemas", "Developer tooling"] as const;

export function HeroSection({ about }: { about: About }) {
  const typed = useTypingEffect(FOCUS_WORDS);

  return (
    <section className="grid gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-24">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
        <p className="text-sm uppercase tracking-[0.35em] text-aqua">Backend engineer</p>
        <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
          Shipping resilient systems with a clean frontend edge.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{about.subheadline}</p>
        <div className="mt-6 rounded-2xl border border-aqua/20 bg-white/5 px-4 py-3 text-lg text-slate-100">
          Focus area: <span className="inline-block min-w-[18ch] text-lime">{typed}</span>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/projects" className="rounded-full bg-aqua px-6 py-3 font-medium text-ink">
            View Projects
          </Link>
          <Link to="/contact" className="rounded-full border border-white/15 px-6 py-3 font-medium text-white">
            Contact
          </Link>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-4 shadow-glow">
          <div className="absolute inset-0 bg-gradient-to-br from-aqua/15 via-transparent to-coral/15" />
          <img src={about.avatar_url ?? "/avatar-dev.svg"} alt="Developer avatar" className="relative mx-auto w-full max-w-sm" />
        </div>
      </motion.div>
    </section>
  );
}
