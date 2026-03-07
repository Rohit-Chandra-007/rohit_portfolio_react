import { FolderKanban, LayoutDashboard, PencilLine, UserCircle2, Wrench } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  ["/admin", "Overview", LayoutDashboard],
  ["/admin/projects", "Projects", FolderKanban],
  ["/admin/blogs", "Blog Posts", PencilLine],
  ["/admin/skills", "Skills", Wrench],
  ["/admin/about", "About", UserCircle2],
] as const;

export function AdminSidebar() {
  return (
    <aside className="rounded-[28px] border border-white/10 bg-ink/80 p-5 shadow-glow">
      <p className="font-display text-xl font-bold text-white">Portfolio Admin</p>
      <nav className="mt-6 space-y-2">
        {items.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === "/admin"} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-slate-300 transition hover:bg-white/5 hover:text-white">
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
