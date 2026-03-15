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
    try {
      await api.saveAbout(token, draft);
      setStatus("About content saved.");
    } catch (e: any) {
      setStatus(`Failed to save: ${e.message}`);
    }
  }

  function addTimelineItem() {
    setDraft(prev => ({
      ...prev,
      timeline: [...(prev.timeline || []), { period: "", title: "", description: "" }]
    }));
  }

  function updateTimelineItem(index: number, field: string, value: string) {
    setDraft(prev => {
      const newTimeline = [...(prev.timeline || [])];
      newTimeline[index] = { ...newTimeline[index], [field]: value };
      return { ...prev, timeline: newTimeline };
    });
  }

  function removeTimelineItem(index: number) {
    setDraft(prev => {
      const newTimeline = [...(prev.timeline || [])];
      newTimeline.splice(index, 1);
      return { ...prev, timeline: newTimeline };
    });
  }

  function addStatItem() {
    setDraft(prev => ({
      ...prev,
      stats: [...(prev.stats || []), { label: "", value: "" }]
    }));
  }

  function updateStatItem(index: number, field: string, val: string) {
    setDraft(prev => {
      const newStats = [...(prev.stats || [])];
      newStats[index] = { ...newStats[index], [field]: val };
      return { ...prev, stats: newStats };
    });
  }

  function removeStatItem(index: number) {
    setDraft(prev => {
      const newStats = [...(prev.stats || [])];
      newStats.splice(index, 1);
      return { ...prev, stats: newStats };
    });
  }

  return (
    <form onSubmit={handleSubmit} className="border border-white/5 bg-[#151515] p-8 flex flex-col font-mono text-sm max-w-3xl">
      <h2 className="font-mono text-2xl font-bold text-white mb-8">About content</h2>

      <label className="text-[#a5a5a5] mb-2">Headline</label>
      <input value={draft.headline ?? ""} onChange={(event) => setDraft({ ...draft, headline: event.target.value })} placeholder="Headline" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

      <label className="text-[#a5a5a5] mb-2">Subheadline</label>
      <textarea value={draft.subheadline ?? ""} onChange={(event) => setDraft({ ...draft, subheadline: event.target.value })} placeholder="Subheadline" rows={3} className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50 resize-y" />

      <div className="grid gap-6 md:grid-cols-2 mb-6">
        <div>
          <label className="text-[#a5a5a5] mb-2 block">Location</label>
          <input value={draft.location ?? ""} onChange={(event) => setDraft({ ...draft, location: event.target.value })} placeholder="Location" className="w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />
        </div>
        <div>
          <label className="text-[#a5a5a5] mb-2 block">Years of experience</label>
          <input value={draft.years_of_experience ?? 0} onChange={(event) => setDraft({ ...draft, years_of_experience: Number(event.target.value) })} type="number" min="0" max="60" placeholder="Years of experience" className="w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />
        </div>
      </div>

      <label className="text-[#a5a5a5] mb-2">Bio</label>
      <textarea value={draft.bio ?? ""} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} placeholder="Bio" rows={7} className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50 resize-y" />

      <label className="text-[#a5a5a5] mb-2">Avatar URL</label>
      <input value={draft.avatar_url ?? ""} onChange={(event) => setDraft({ ...draft, avatar_url: event.target.value })} placeholder="Avatar URL" className="mb-6 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

      <label className="text-[#a5a5a5] mb-2">Resume URL</label>
      <input value={draft.resume_url ?? ""} onChange={(event) => setDraft({ ...draft, resume_url: event.target.value })} placeholder="Resume URL" className="mb-8 w-full border border-white/10 bg-[#111] px-4 py-3 text-white focus:outline-none focus:border-green-500/50" />

      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <label className="text-[#a5a5a5] font-bold">Experience & Education (Timeline)</label>
          <button type="button" onClick={addTimelineItem} className="text-green-500 hover:text-green-400 text-xs tracking-widest uppercase border border-green-500/50 px-3 py-1 bg-green-500/10 hover:bg-green-500/20">
            + Add Item
          </button>
        </div>

        {draft.timeline?.map((item, idx) => (
          <div key={idx} className="border border-white/5 bg-[#111] p-4 mb-4 relative">
            <button type="button" onClick={() => removeTimelineItem(idx)} className="absolute top-4 right-4 text-red-500 hover:text-red-400 text-xs tracking-widest uppercase font-bold">Remove</button>
            <input value={item.period} onChange={(e) => updateTimelineItem(idx, "period", e.target.value)} placeholder="Period (e.g. 2021 - Present)" className="mb-4 w-full border border-white/10 bg-[#151515] px-4 py-2 text-white focus:outline-none focus:border-green-500/50 text-sm" />
            <input value={item.title} onChange={(e) => updateTimelineItem(idx, "title", e.target.value)} placeholder="Title / Role" className="mb-4 w-full border border-white/10 bg-[#151515] px-4 py-2 text-white focus:outline-none focus:border-green-500/50 text-sm" />
            <textarea value={item.description} onChange={(e) => updateTimelineItem(idx, "description", e.target.value)} placeholder="Description" rows={3} className="w-full border border-white/10 bg-[#151515] px-4 py-2 text-white focus:outline-none focus:border-green-500/50 resize-y text-sm" />
          </div>
        ))}
        {(!draft.timeline || draft.timeline.length === 0) && (
          <p className="text-[#a5a5a5] text-sm py-4 border border-dashed border-white/10 text-center">No timeline items added.</p>
        )}
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <label className="text-[#a5a5a5] font-bold">What I Do (Services & Focus Areas)</label>
          <button type="button" onClick={addStatItem} className="text-green-500 hover:text-green-400 text-xs tracking-widest uppercase border border-green-500/50 px-3 py-1 bg-green-500/10 hover:bg-green-500/20">
            + Add Focus Area
          </button>
        </div>

        {draft.stats?.map((item, idx) => (
          <div key={idx} className="border border-white/5 bg-[#111] p-4 mb-4 relative">
            <button type="button" onClick={() => removeStatItem(idx)} className="absolute top-4 right-4 text-red-500 hover:text-red-400 text-xs tracking-widest uppercase font-bold">Remove</button>
            <input value={item.label} onChange={(e) => updateStatItem(idx, "label", e.target.value)} placeholder="Title (e.g. Backend Architecture)" className="mb-4 w-full border border-white/10 bg-[#151515] px-4 py-2 text-white focus:outline-none focus:border-green-500/50 text-sm" />
            <textarea value={item.value} onChange={(e) => updateStatItem(idx, "value", e.target.value)} placeholder="Comma separated items (e.g. REST API, Databases, Auth)" rows={3} className="w-full border border-white/10 bg-[#151515] px-4 py-2 text-white focus:outline-none focus:border-green-500/50 resize-y text-sm" />
          </div>
        ))}
        {(!draft.stats || draft.stats.length === 0) && (
          <p className="text-[#a5a5a5] text-sm py-4 border border-dashed border-white/10 text-center">No focus areas added.</p>
        )}
      </div>

      <button type="submit" className="border border-green-500 text-green-500 hover:bg-green-500/10 transition-colors px-6 py-3 font-bold uppercase text-xs tracking-widest text-center self-start">Save about info</button>
      {status ? <p className="mt-4 text-sm text-green-500">{status}</p> : null}
    </form>
  );
}
