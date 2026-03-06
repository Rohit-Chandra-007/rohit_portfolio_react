import type { About, AuthUser, Blog, DashboardMetrics, MessagePayload, Project, Skill, SkillGroups } from "../types";
import { fallbackAbout, fallbackBlogs, fallbackProjects, fallbackSkills } from "../data/fallback";

const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api";

async function request<T>(path: string, init?: RequestInit, fallback?: T): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
      ...init,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (error) {
    if (fallback !== undefined) {
      return fallback;
    }

    throw error;
  }
}

export const api = {
  getProjects: () => request<Project[]>("/projects", undefined, fallbackProjects),
  getProject: (slug: string) => request<Project>(`/projects/${slug}`, undefined, fallbackProjects[0]),
  getBlogs: () => request<Blog[]>("/blogs", undefined, fallbackBlogs),
  getBlog: (slug: string) => request<Blog>(`/blogs/${slug}`, undefined, fallbackBlogs[0]),
  getSkills: () => request<SkillGroups>("/skills", undefined, fallbackSkills),
  getAbout: () => request<About>("/about", undefined, fallbackAbout),
  sendContact: (payload: MessagePayload) =>
    request<{ message: string }>("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  login: (email: string, password: string) =>
    request<{ token: string; user: AuthUser }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  me: (token: string) =>
    request<AuthUser>("/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    }),
  logout: (token: string) =>
    request<{ message: string }>("/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }),
  getDashboard: (token: string) =>
    request<DashboardMetrics>("/admin/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    }, { projects: 3, blogs: 2, skills: 15, messages: 0, unreadMessages: 0 }),
  getAdminProjects: (token: string) =>
    request<Project[]>("/admin/projects", {
      headers: { Authorization: `Bearer ${token}` },
    }, fallbackProjects),
  saveProject: (token: string, payload: Partial<Project>) =>
    request<Project>(payload.id ? `/admin/projects/${payload.id}` : "/admin/projects", {
      method: payload.id ? "PUT" : "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),
  deleteProject: (token: string, id: number) =>
    request<undefined>(`/admin/projects/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAdminBlogs: (token: string) =>
    request<Blog[]>("/admin/blogs", {
      headers: { Authorization: `Bearer ${token}` },
    }, fallbackBlogs),
  getAdminBlog: (token: string, id: number) =>
    request<Blog>(`/admin/blogs/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }, fallbackBlogs[0]),
  saveBlog: (token: string, payload: Partial<Blog>) =>
    request<Blog>(payload.id ? `/admin/blogs/${payload.id}` : "/admin/blogs", {
      method: payload.id ? "PUT" : "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),
  deleteBlog: (token: string, id: number) =>
    request<undefined>(`/admin/blogs/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAdminSkills: (token: string) =>
    request<Skill[]>("/admin/skills", {
      headers: { Authorization: `Bearer ${token}` },
    }, Object.values(fallbackSkills).flat()),
  saveSkill: (token: string, payload: Partial<Skill>) =>
    request<Skill>(payload.id ? `/admin/skills/${payload.id}` : "/admin/skills", {
      method: payload.id ? "PUT" : "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),
  deleteSkill: (token: string, id: number) =>
    request<undefined>(`/admin/skills/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAdminAbout: (token: string) =>
    request<About>("/admin/about", {
      headers: { Authorization: `Bearer ${token}` },
    }, fallbackAbout),
  saveAbout: (token: string, payload: Partial<About>) =>
    request<About>("/admin/about", {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),
};
