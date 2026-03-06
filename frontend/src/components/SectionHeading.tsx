export function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-aqua">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold text-white md:text-4xl">{title}</h2>
      {body ? <p className="mt-4 text-base leading-7 text-slate-300">{body}</p> : null}
    </div>
  );
}
