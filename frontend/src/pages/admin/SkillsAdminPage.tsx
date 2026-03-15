import { FormEvent, useEffect, useState } from "react";
import { CrudTable } from "../../components/admin/CrudTable";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { Skill } from "../../types";

const emptySkill: Partial<Skill> = { name: "", category: "Backend", proficiency: 80, sort_order: 0 };

export function SkillsAdminPage() {
  const { token } = useAuth();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [draft, setDraft] = useState<Partial<Skill>>(emptySkill);

  const refresh = () => token && api.getAdminSkills(token).then(setSkills);

  useEffect(() => {
    refresh();
  }, [token]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    await api.saveSkill(token, draft);
    setDraft(emptySkill);
    refresh();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <CrudTable
        title="Skills"
        rows={skills}
        columns={[
          { label: "Name", render: (skill) => skill.name },
          { label: "Category", render: (skill) => skill.category },
          { label: "Proficiency", render: (skill) => `${skill.proficiency}%` },
        ]}
        onEdit={setDraft}
        onDelete={(skill) => token && void api.deleteSkill(token, skill.id).then(() => { refresh(); })}
      />
      <form onSubmit={handleSubmit} className="border border-white/5 bg-[#151515] p-5 flex flex-col font-mono text-sm self-start">
        <h2 className="font-mono text-2xl font-bold text-white mb-6">{draft.id ? "Edit skill" : "New skill"}</h2>

        <label className="text-[#a5a5a5] mb-2">Skill name</label>
        <input value={draft.name ?? ""} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Skill name" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

        <label className="text-[#a5a5a5] mb-2">Category</label>
        <input value={draft.category ?? ""} onChange={(event) => setDraft({ ...draft, category: event.target.value })} placeholder="Category" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

        <label className="text-[#a5a5a5] mb-2">Proficiency (1-100)</label>
        <input value={draft.proficiency ?? 80} onChange={(event) => setDraft({ ...draft, proficiency: Number(event.target.value) })} type="number" min="1" max="100" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

        <button type="submit" className="mt-4 border border-green-500 text-green-500 hover:bg-green-500/10 transition-colors px-6 py-3 font-bold uppercase text-xs tracking-widest text-center self-start">Save skill</button>
      </form>
    </div>
  );
}
