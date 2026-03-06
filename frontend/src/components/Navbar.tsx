import { Moon, Sun } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/skills", "Skills"],
  ["/projects", "Projects"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <NavLink to="/" className="font-display text-lg font-bold text-white">
          chand<span className="text-aqua">.dev</span>
        </NavLink>
        <nav className="ml-6 flex flex-1 justify-center gap-3 overflow-x-auto px-2 md:gap-5">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className="whitespace-nowrap text-sm text-slate-300 transition hover:text-white">
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:border-aqua/40 hover:text-white"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
