import React from "react";
import { Download, Mail, MapPin, Phone, UserRound } from "lucide-react";
import type { About } from "../types";

export function ProfileSidebar({ about, onScheduleClick }: { about: About; onScheduleClick: () => void }) {
    return (
        <aside className="hidden w-[260px] flex-col border-r border-[#1a1a1a] xl:flex flex-shrink-0">
            <div className="terminal-main terminal-scroll p-6 pb-20">
                <div className="flex items-center gap-4 mb-8">
                    <img
                        src={about.avatar_url ?? "/avatar-dev.svg"}
                        alt="Developer portrait"
                        className="h-16 w-16 border border-[#2e2e2e] object-cover"
                    />
                    <div>
                        <h2 className="font-mono text-lg font-bold text-[#f4f1eb]">Rohit Chandra</h2>
                        <p className="font-mono text-sm text-[#7f7f7f]">{about.headline || "Backend Engineer"}</p>
                    </div>
                </div>

                <p className="font-mono text-sm leading-relaxed text-[#b6b6b6] mb-8">
                    {about.subheadline || "I design and build scalable backend systems, real-time workflows, and production-grade APIs."}
                </p>

                <div className="space-y-6 border-t border-[#1a1a1a] pt-8 font-mono text-xs text-[#a5a5a5]">
                    <div className="flex items-center gap-3">
                        <UserRound size={16} /> <span>{about.years_of_experience || 2}+ years of experience</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <MapPin size={16} /> <span>{about.location || "Noida, India"}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <UserRound size={16} /> <span>English, Hindi</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Mail size={16} /> <span>chandrarohit91@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone size={16} /> <span>+91 97603 20892</span>
                    </div>
                </div>

                <div className="mt-12 space-y-4">
                    <a
                        className="flex w-full items-center justify-between border border-[#2e2e2e] p-3 text-sm font-semibold text-[#f4f1eb] transition-colors hover:bg-[#1a1a1a]"
                        href={about.resume_url ?? "#"}
                    >
                        Download CV <Download size={16} />
                    </a>
                    <button
                        type="button"
                        className="flex w-full items-center justify-center bg-[#f4f1eb] p-3 text-sm font-bold text-[#111] transition-transform hover:-translate-y-1"
                        onClick={onScheduleClick}
                    >
                        Schedule a call
                    </button>
                </div>
            </div>
        </aside>
    );
}
