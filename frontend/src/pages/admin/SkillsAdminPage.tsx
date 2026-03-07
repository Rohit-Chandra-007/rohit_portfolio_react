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
      <form onSubmit={handleSubmit} className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-glow">
        <h2 className="font-display text-2xl font-semibold text-white">{draft.id ? "Edit skill" : "New skill"}</h2>
        <input value={draft.name ?? ""} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Skill name" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <input value={draft.category ?? ""} onChange={(event) => setDraft({ ...draft, category: event.target.value })} placeholder="Category" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <input value={draft.proficiency ?? 80} onChange={(event) => setDraft({ ...draft, proficiency: Number(event.target.value) })} type="number" min="1" max="100" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <button type="submit" className="mt-5 rounded-full bg-aqua px-5 py-3 font-medium text-ink">Save skill</button>
      </form>
    </div>
  );
}
