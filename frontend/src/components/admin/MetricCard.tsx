export function MetricCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-glow">
      <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-3 font-display text-4xl font-bold text-white">{value}</p>
    </div>
  );
}
