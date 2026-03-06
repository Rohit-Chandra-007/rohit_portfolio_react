import { motion } from "framer-motion";

export function TimelineSection({ timeline = [] }: { timeline?: { period: string; title: string; description: string }[] }) {
  return (
    <div className="mt-10 space-y-5">
      {timeline.map((item, index) => (
        <motion.div
          key={`${item.period}-${item.title}`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
          className="rounded-[24px] border border-white/10 bg-white/5 p-5"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-aqua">{item.period}</p>
          <h3 className="mt-3 font-display text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
