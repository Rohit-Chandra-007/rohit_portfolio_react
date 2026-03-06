import type { About, Blog, Project, SkillGroups } from "../types";

export const fallbackAbout: About = {
  id: 1,
  headline: "Backend-focused software developer",
  subheadline: "I build Laravel APIs, admin systems, and durable product foundations.",
  bio: "I design backend-first systems with clean contracts, practical frontend layers, and a bias toward maintainable delivery.",
  location: "Remote",
  years_of_experience: 6,
  avatar_url: "/avatar-dev.svg",
  stats: [
    { label: "Years building APIs", value: "6+" },
    { label: "Projects shipped", value: "24" },
    { label: "Stack focus", value: "Laravel + React" },
  ],
  timeline: [
    { period: "2024 - Present", title: "Senior Backend Engineer", description: "Owning API architecture and delivery workflows." },
    { period: "2021 - 2024", title: "Full Stack Engineer", description: "Building dashboards and content platforms." },
  ],
  social_links: [
    { label: "GitHub", url: "https://github.com/example" },
    { label: "LinkedIn", url: "https://linkedin.com/in/example" },
  ],
};

export const fallbackProjects: Project[] = [
  {
    id: 1,
    title: "OrderFlow API Platform",
    slug: "orderflow-api-platform",
    summary: "A modular Laravel API for operations-heavy teams.",
    description: "Tenant-aware API platform with reporting, imports, and admin tooling.",
    tech_stack: ["Laravel", "MySQL", "React", "TailwindCSS"],
    github_url: "https://github.com/example/orderflow",
    demo_url: "https://demo.example.com/orderflow",
    image_urls: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"],
    featured: true,
    published: true,
    sort_order: 1,
  },
];

export const fallbackBlogs: Blog[] = [
  {
    id: 1,
    title: "Designing Laravel APIs for Long-Term Change",
    slug: "designing-laravel-apis-for-long-term-change",
    excerpt: "Patterns for versioning and stable contracts.",
    content: "Stable APIs are product surfaces. Treat them like one.",
    cover_image_url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    published: true,
    published_at: new Date().toISOString(),
  },
];

export const fallbackSkills: SkillGroups = {
  Backend: [
    { id: 1, name: "Laravel", category: "Backend", proficiency: 95, sort_order: 1 },
    { id: 2, name: "PHP", category: "Backend", proficiency: 94, sort_order: 2 },
    { id: 3, name: "REST APIs", category: "Backend", proficiency: 96, sort_order: 3 },
    { id: 4, name: "MySQL", category: "Backend", proficiency: 91, sort_order: 4 },
    { id: 5, name: "Database Design", category: "Backend", proficiency: 93, sort_order: 5 },
  ],
  Frontend: [
    { id: 6, name: "React", category: "Frontend", proficiency: 88, sort_order: 1 },
    { id: 7, name: "TypeScript", category: "Frontend", proficiency: 87, sort_order: 2 },
    { id: 8, name: "HTML", category: "Frontend", proficiency: 89, sort_order: 3 },
    { id: 9, name: "CSS", category: "Frontend", proficiency: 84, sort_order: 4 },
    { id: 10, name: "Tailwind", category: "Frontend", proficiency: 86, sort_order: 5 },
  ],
  Tools: [
    { id: 11, name: "Git", category: "Tools", proficiency: 92, sort_order: 1 },
    { id: 12, name: "GitHub", category: "Tools", proficiency: 90, sort_order: 2 },
    { id: 13, name: "Linux", category: "Tools", proficiency: 89, sort_order: 3 },
    { id: 14, name: "WSL", category: "Tools", proficiency: 90, sort_order: 4 },
    { id: 15, name: "VS Code", category: "Tools", proficiency: 91, sort_order: 5 },
  ],
};
