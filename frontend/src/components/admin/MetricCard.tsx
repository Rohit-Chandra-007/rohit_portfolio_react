export function MetricCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="border border-white/5 bg-[#151515] p-5 pl-6 border-l-4 border-l-green-500 font-mono">
      <p className="text-sm uppercase tracking-widest text-[#a5a5a5]">{label}</p>
      <p className="mt-4 font-mono text-4xl font-bold text-white">{value}</p>
    </div>
  );
}
