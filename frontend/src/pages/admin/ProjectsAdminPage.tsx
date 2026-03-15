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
      <form onSubmit={handleSubmit} className="border border-white/5 bg-[#151515] p-5 flex flex-col font-mono text-sm self-start">
        <h2 className="font-mono text-2xl font-bold text-white mb-6">{draft.id ? "Edit Project" : "New Project"}</h2>

        <label className="text-[#a5a5a5] mb-2">Title</label>
        <input value={draft.title ?? ""} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Title" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

        <label className="text-[#a5a5a5] mb-2">Summary</label>
        <input value={draft.summary ?? ""} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} placeholder="Summary" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

        <label className="text-[#a5a5a5] mb-2">Description</label>
        <textarea value={draft.description ?? ""} onChange={(event) => setDraft({ ...draft, description: event.target.value })} placeholder="Description" rows={5} className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50 resize-y" />

        <label className="text-[#a5a5a5] mb-2">Tech Stack (CSV)</label>
        <input value={draft.tech_stack?.join(", ") ?? ""} onChange={(event) => setDraft({ ...draft, tech_stack: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} placeholder="Tech stack, comma separated" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

        <label className="text-[#a5a5a5] mb-2">Image URLs (CSV)</label>
        <input value={draft.image_urls?.join(", ") ?? ""} onChange={(event) => setDraft({ ...draft, image_urls: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} placeholder="Image URLs, comma separated" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

        <button type="submit" className="mt-4 border border-green-500 text-green-500 hover:bg-green-500/10 transition-colors px-6 py-3 font-bold uppercase text-xs tracking-widest text-center self-start">Save project</button>
      </form>
    </div>
  );
}
