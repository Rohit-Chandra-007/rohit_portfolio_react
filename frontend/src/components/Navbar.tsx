import { NavLink } from "react-router-dom";

const links = [
  ["/", "rohit.info"],
  ["/projects", "work.done"],
  ["/blog", "blog.share"],
];

export function Navbar() {
  const currentTime = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/95 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 overflow-x-auto px-4 py-3 text-sm text-[#d4d4d4] md:px-6">
        <div className="hidden min-w-[180px] whitespace-nowrap text-[#ece5d8] md:block">Welcome to my world!</div>
        <nav className="flex flex-1 justify-center gap-1">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `terminal-tab whitespace-nowrap ${isActive ? "terminal-tab--active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden min-w-[320px] justify-end gap-4 whitespace-nowrap text-[#d4d4d4] xl:flex">
          <span className="rounded bg-[#182313] px-3 py-1 text-[#8dff7f]">Open to new work</span>
          <span>Los Angeles, USA</span>
          <span>My time: {currentTime}</span>
        </div>
      </div>
    </header>
  );
}
