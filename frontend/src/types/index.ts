export type Project = {
  id: number;
  title: string;
  slug: string;
  summary: string;
  description: string;
  tech_stack: string[];
  github_url?: string | null;
  demo_url?: string | null;
  image_urls?: string[] | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
};

export type Blog = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url?: string | null;
  published: boolean;
  published_at?: string | null;
};

export type Skill = {
  id: number;
  name: string;
  category: string;
  proficiency: number;
  icon?: string | null;
  sort_order: number;
};

export type SkillGroups = Record<string, Skill[]>;

export type About = {
  id: number;
  headline: string;
  subheadline: string;
  bio: string;
  location?: string | null;
  years_of_experience: number;
  avatar_url?: string | null;
  resume_url?: string | null;
  stats?: { label: string; value: string }[];
  timeline?: { period: string; title: string; description: string }[];
  social_links?: { label: string; url: string }[];
};

export type MessagePayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type DashboardMetrics = {
  projects: number;
  blogs: number;
  skills: number;
  messages: number;
  unreadMessages: number;
};

export type AuthUser = {
  id: number;
  name: string;
  email: string;
};
