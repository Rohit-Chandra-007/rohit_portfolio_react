import type { About, Blog, Project, SkillGroups } from "../types";

export const fallbackAbout: About = {
  id: 1,
  headline: "Software engineer building scalable backend systems",
  subheadline: "Hands-on experience designing scalable backend systems, real-time workflows, and distributed integrations using PHP and MySQL.",
  bio: "Software Engineer with hands-on experience designing scalable backend systems, real-time workflows, and distributed integrations using PHP and MySQL. Strong foundation in system design, API development, performance optimization, and building reliable production-grade services.",
  location: "Noida, India",
  years_of_experience: 2,
  avatar_url: "/avatar-dev.svg",
  resume_url: "#",
  stats: [
    { label: "Current role", value: "Software Engineer Intern" },
    { label: "Core stack", value: "PHP + MySQL" },
    { label: "Delivery scale", value: "500+ / day" },
  ],
  timeline: [
    {
      period: "Dec 2025 - Present",
      title: "Software Engineer Intern · Netways Technologies LLP",
      description: "Engineered a multi-role logistics platform handling 500+ deliveries per day across Kenya and the USA, integrated Stripe, PayPal, and M-Pesa, and built a multi-channel notification layer for real-time tracking.",
    },
    {
      period: "Sept 2024 - Sept 2025",
      title: "Software Engineer Intern · Basix Education / Purnpariksha Edutech",
      description: "Developed and maintained REST APIs for student and staff management workflows, improved backend reliability through validation and centralized error handling, and optimized reporting queries in production.",
    },
  ],
  social_links: [
    { label: "Email", url: "mailto:chandrarohit91@gmail.com" },
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
  ],
};

export const fallbackProjects: Project[] = [
  {
    id: 1,
    title: "Spotify Clone Backend",
    slug: "spotify-clone-backend",
    summary: "A production-ready backend powering authentication, media upload, and streaming workflows.",
    description: "Built a backend for a Flutter music player with JWT authentication, secure password hashing, SQLAlchemy ORM models, Alembic migrations, and Cloudinary-powered media delivery.",
    tech_stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Cloudinary", "JWT"],
    github_url: "https://github.com/",
    demo_url: null,
    image_urls: ["https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80"],
    featured: true,
    published: true,
    sort_order: 1,
  },
  {
    id: 2,
    title: "Logistics Delivery Platform",
    slug: "logistics-delivery-platform",
    summary: "A multi-role logistics system built for real-time tracking and payment reliability.",
    description: "Designed delivery lifecycle workflows, scalable schemas, payment integrations for Stripe, PayPal, and M-Pesa, and real-time updates through WhatsApp, SMS, email, and Telegram.",
    tech_stack: ["PHP", "MySQL", "WebSockets", "Pusher", "Laravel Echo", "M-Pesa"],
    github_url: null,
    demo_url: null,
    image_urls: ["https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"],
    featured: true,
    published: true,
    sort_order: 2,
  },
  {
    id: 3,
    title: "Education Management APIs",
    slug: "education-management-apis",
    summary: "REST APIs for student and staff management with stronger reliability and reporting performance.",
    description: "Developed and maintained APIs for education workflows, centralized validation and error handling, and optimized production reporting queries for better backend reliability.",
    tech_stack: ["PHP", "REST API", "MySQL", "Validation", "Error Handling"],
    github_url: null,
    demo_url: null,
    image_urls: ["https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80"],
    featured: true,
    published: true,
    sort_order: 3,
  },
];

export const fallbackBlogs: Blog[] = [
  {
    id: 1,
    title: "Designing Enum-Driven Delivery Workflows",
    slug: "designing-enum-driven-delivery-workflows",
    excerpt: "How to model a delivery lifecycle cleanly when operations, payments, and tracking all depend on state.",
    content: "Delivery systems break down when state transitions are vague. Enum-driven workflows, explicit lifecycle rules, and careful schema design make logistics platforms easier to reason about and easier to scale.",
    cover_image_url: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1200&q=80",
    published: true,
    published_at: "2026-02-10T00:00:00.000Z",
  },
  {
    id: 2,
    title: "Improving API Performance by Fixing N+1 Queries",
    slug: "improving-api-performance-by-fixing-n-plus-one-queries",
    excerpt: "A practical look at query bottlenecks, indexing, and reliable debugging in production APIs.",
    content: "N+1 query issues rarely stay small in production. Profiling query patterns, reducing unnecessary relationships, and aligning indexes with actual read paths can produce a noticeable improvement in API latency.",
    cover_image_url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    published: true,
    published_at: "2026-01-18T00:00:00.000Z",
  },
  {
    id: 3,
    title: "Real-Time Notifications Across WhatsApp, SMS, Email, and Telegram",
    slug: "real-time-notifications-across-whatsapp-sms-email-and-telegram",
    excerpt: "What changes when a notification system has to support multiple channels without losing delivery context.",
    content: "A multi-channel notification pipeline is more than a set of integrations. It needs clear delivery events, retry strategy, traceable logs, and channel-aware formatting so the system stays reliable as traffic grows.",
    cover_image_url: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
    published: true,
    published_at: "2025-12-22T00:00:00.000Z",
  },
];

export const fallbackSkills: SkillGroups = {
  Languages: [
    { id: 1, name: "PHP", category: "Languages", proficiency: 92, sort_order: 1 },
    { id: 2, name: "SQL", category: "Languages", proficiency: 90, sort_order: 2 },
    { id: 3, name: "Python", category: "Languages", proficiency: 68, sort_order: 3 },
  ],
  Backend: [
    { id: 4, name: "REST APIs", category: "Backend", proficiency: 94, sort_order: 1 },
    { id: 5, name: "HTTP Lifecycle", category: "Backend", proficiency: 88, sort_order: 2 },
    { id: 6, name: "Middleware", category: "Backend", proficiency: 89, sort_order: 3 },
    { id: 7, name: "Auth & ACL", category: "Backend", proficiency: 87, sort_order: 4 },
  ],
  Databases: [
    { id: 8, name: "MySQL", category: "Databases", proficiency: 91, sort_order: 1 },
    { id: 9, name: "PostgreSQL", category: "Databases", proficiency: 72, sort_order: 2 },
    { id: 10, name: "Schema Design", category: "Databases", proficiency: 90, sort_order: 3 },
    { id: 11, name: "Query Optimization", category: "Databases", proficiency: 88, sort_order: 4 },
  ],
  RealTime: [
    { id: 12, name: "WebSockets", category: "RealTime", proficiency: 84, sort_order: 1 },
    { id: 13, name: "Pusher", category: "RealTime", proficiency: 82, sort_order: 2 },
    { id: 14, name: "Laravel Echo", category: "RealTime", proficiency: 80, sort_order: 3 },
  ],
  Integrations: [
    { id: 15, name: "Stripe", category: "Integrations", proficiency: 85, sort_order: 1 },
    { id: 16, name: "PayPal", category: "Integrations", proficiency: 84, sort_order: 2 },
    { id: 17, name: "M-Pesa", category: "Integrations", proficiency: 82, sort_order: 3 },
    { id: 18, name: "Telegram Bot API", category: "Integrations", proficiency: 78, sort_order: 4 },
  ],
  Tools: [
    { id: 19, name: "Git", category: "Tools", proficiency: 90, sort_order: 1 },
    { id: 20, name: "Linux CLI", category: "Tools", proficiency: 86, sort_order: 2 },
    { id: 21, name: "Postman", category: "Tools", proficiency: 88, sort_order: 3 },
    { id: 22, name: "Debugging", category: "Tools", proficiency: 87, sort_order: 4 },
    { id: 23, name: "Profiling", category: "Tools", proficiency: 82, sort_order: 5 },
  ],
};
