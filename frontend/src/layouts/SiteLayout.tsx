import { Mail, MapPin, Phone, Send, SquareTerminal, UserRound } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { usePublicSiteData } from "../context/PublicSiteDataContext";

type SectionLink = {
  id?: string;
  label: string;
};

const sectionIndex: Record<string, SectionLink[]> = {
  "/": [
    { id: "hero", label: "Index" },
    { id: "work", label: "Work" },
    { id: "about-me", label: "About me" },
    { id: "what-i-do", label: "What I do" },
    { id: "tech-stack", label: "Tech stack" },
    { id: "awards", label: "Awards" },
    { id: "client-word", label: "Client's word" },
    { id: "blog", label: "Blog" },
    { id: "contact-me", label: "Contact me" },
  ],
  "/projects": [{ label: "Projects" }, { label: "Featured work" }],
  "/blog": [{ label: "Blog" }, { label: "Writing archive" }],
};

export function SiteLayout() {
  const { about } = usePublicSiteData();
  const location = useLocation();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement | null>(null);
  const indexInnerRef = useRef<HTMLDivElement | null>(null);
  const currentIndex = useMemo(() => sectionIndex[location.pathname] ?? [{ label: "Index" }], [location.pathname]);
  const [activeSection, setActiveSection] = useState(currentIndex[0]?.id ?? "");

  useEffect(() => {
    setActiveSection(currentIndex[0]?.id ?? "");
  }, [currentIndex]);

  useEffect(() => {
    if (location.pathname !== "/" || !mainRef.current) {
      return;
    }

    const sections = currentIndex
      .map((item) => item.id)
      .filter((id): id is string => Boolean(id))
      .map((id) => mainRef.current?.querySelector<HTMLElement>(`#${id}`))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]?.target.id) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        root: mainRef.current,
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.2, 0.35, 0.55],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [currentIndex, location.pathname]);

  useEffect(() => {
    if (!indexInnerRef.current || !activeSection) {
      return;
    }

    const activeButton = indexInnerRef.current.querySelector<HTMLElement>(".terminal-index__item--active");
    activeButton?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [activeSection]);

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash || !mainRef.current) {
      return;
    }

    const id = location.hash.replace("#", "");
    const element = mainRef.current.querySelector<HTMLElement>(`#${id}`);
    if (!element) {
      return;
    }

    requestAnimationFrame(() => {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [location.hash, location.pathname]);

  function scrollToSection(id?: string) {
    if (!id || !mainRef.current) {
      return;
    }

    const element = mainRef.current.querySelector<HTMLElement>(`#${id}`);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function jumpToContact() {
    if (location.pathname === "/") {
      scrollToSection("contact-me");
      return;
    }

    void navigate("/#contact-me");
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#0d0d0d] text-[#f4f1eb]">
      <Navbar />
      <div className="grid min-h-0 flex-1 xl:grid-cols-[320px_minmax(0,1fr)_250px]">
        <aside className="terminal-rail hidden xl:flex">
          <div className="terminal-rail__scroll">
            <div className="terminal-profile">
              <img src={about.avatar_url ?? "/avatar-dev.svg"} alt="Developer portrait" className="h-20 w-20 border border-white/10 object-cover" />
              <div>
                <p className="font-mono text-[2rem] font-semibold leading-none text-[#f4f1eb]">Rohit Kumar</p>
                <p className="mt-3 font-mono text-xl text-[#a9a9a9]">{about.headline}</p>
              </div>
            </div>
            <p className="terminal-summary">{about.bio}</p>
            <div className="space-y-5 border-t border-white/10 pt-8 text-[#b8b8b8]">
              <div className="terminal-meta"><SquareTerminal size={18} /> {about.years_of_experience}+ years of experience</div>
              <div className="terminal-meta"><MapPin size={18} /> {about.location ?? "Remote"}</div>
              <div className="terminal-meta"><UserRound size={18} /> English, product-focused delivery</div>
              <div className="terminal-meta"><Mail size={18} /> hello@rohit.info</div>
              <div className="terminal-meta"><Phone size={18} /> +1 555 125 458</div>
            </div>
            <div className="mt-10 space-y-4">
              <a className="terminal-button" href={about.resume_url ?? "#"}>Download CV <span>↓</span></a>
              <button type="button" className="terminal-button terminal-button--solid" onClick={jumpToContact}>Schedule a call</button>
            </div>
          </div>
        </aside>
        <main ref={mainRef} className="terminal-main">
          <Outlet />
          <Footer />
        </main>
        <aside className="terminal-index hidden xl:flex">
          <div ref={indexInnerRef} className="terminal-index__inner">
            {currentIndex.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`terminal-index__item ${item.id && item.id === activeSection ? "terminal-index__item--active" : ""}`}
              >
                {item.label}
              </button>
            ))}
            <button type="button" className="terminal-float-cta" onClick={jumpToContact}>
              <Send size={16} />
              Start a project
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
