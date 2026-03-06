import { FormEvent, useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { About } from "../../types";

export function AboutAdminPage() {
  const { token } = useAuth();
  const [draft, setDraft] = useState<Partial<About>>({});
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    void api.getAdminAbout(token).then(setDraft);
  }, [token]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    await api.saveAbout(token, draft);
    setStatus("About content saved.");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glow">
      <h2 className="font-display text-2xl font-semibold text-white">About content</h2>
      <input value={draft.headline ?? ""} onChange={(event) => setDraft({ ...draft, headline: event.target.value })} placeholder="Headline" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
      <input value={draft.subheadline ?? ""} onChange={(event) => setDraft({ ...draft, subheadline: event.target.value })} placeholder="Subheadline" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <input value={draft.location ?? ""} onChange={(event) => setDraft({ ...draft, location: event.target.value })} placeholder="Location" className="w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <input value={draft.years_of_experience ?? 0} onChange={(event) => setDraft({ ...draft, years_of_experience: Number(event.target.value) })} type="number" min="0" max="60" placeholder="Years of experience" className="w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
      </div>
      <textarea value={draft.bio ?? ""} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} placeholder="Bio" rows={7} className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
      <input value={draft.avatar_url ?? ""} onChange={(event) => setDraft({ ...draft, avatar_url: event.target.value })} placeholder="Avatar URL" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
      <button type="submit" className="mt-5 rounded-full bg-aqua px-5 py-3 font-medium text-ink">Save about info</button>
      {status ? <p className="mt-4 text-sm text-lime">{status}</p> : null}
    </form>
  );
}
