import type { Skill } from "../types";

export function SkillPill({ skill }: { skill: Skill }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glow">
      <div className="flex items-center justify-between">
        <span className="font-medium text-white">{skill.name}</span>
        <span className="text-sm text-aqua">{skill.proficiency}%</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-white/10">
        <div className="h-2 rounded-full bg-gradient-to-r from-aqua to-lime" style={{ width: `${skill.proficiency}%` }} />
      </div>
    </div>
  );
}
