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
    <aside className="border border-white/5 bg-[#151515] p-5 h-[calc(100vh-3rem)] sticky top-6">
      <p className="font-mono text-xl font-bold text-white mb-2">rohit.admin</p>
      <div className="h-[1px] w-full bg-white/5 mb-6"></div>
      <nav className="mt-6 space-y-2">
        {items.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === "/admin"} className={({ isActive }) => `flex items-center gap-3 px-4 py-3 text-[#a5a5a5] border-l-2 transition-colors hover:bg-white/5 hover:text-white ${isActive ? "border-green-500 bg-white/5 text-white" : "border-transparent"}`}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
