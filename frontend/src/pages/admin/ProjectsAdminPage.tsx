import { FormEvent, useEffect, useState } from "react";
import { CrudTable } from "../../components/admin/CrudTable";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { Project } from "../../types";

const emptyProject: Partial<Project> = { title: "", summary: "", description: "", tech_stack: [], image_urls: [], featured: false, published: true, sort_order: 0 };

export function ProjectsAdminPage() {
  const { token } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [draft, setDraft] = useState<Partial<Project>>(emptyProject);

  const refresh = () => token && api.getAdminProjects(token).then(setProjects);

  useEffect(() => {
    refresh();
  }, [token]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    await api.saveProject(token, draft);
    setDraft(emptyProject);
    refresh();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <CrudTable
        title="Projects"
        rows={projects}
        columns={[
          { label: "Title", render: (project) => project.title },
          { label: "Stack", render: (project) => project.tech_stack.join(", ") },
          { label: "Featured", render: (project) => (project.featured ? "Yes" : "No") },
        ]}
        onEdit={setDraft}
        onDelete={(project) => token && void api.deleteProject(token, project.id).then(() => { refresh(); })}
      />
      <form onSubmit={handleSubmit} className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-glow">
        <h2 className="font-display text-2xl font-semibold text-white">{draft.id ? "Edit project" : "New project"}</h2>
        <input value={draft.title ?? ""} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Title" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <input value={draft.summary ?? ""} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} placeholder="Summary" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <textarea value={draft.description ?? ""} onChange={(event) => setDraft({ ...draft, description: event.target.value })} placeholder="Description" rows={5} className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <input value={draft.tech_stack?.join(", ") ?? ""} onChange={(event) => setDraft({ ...draft, tech_stack: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} placeholder="Tech stack, comma separated" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <input value={draft.image_urls?.join(", ") ?? ""} onChange={(event) => setDraft({ ...draft, image_urls: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} placeholder="Image URLs, comma separated" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <button type="submit" className="mt-5 rounded-full bg-aqua px-5 py-3 font-medium text-ink">Save project</button>
      </form>
    </div>
  );
}
