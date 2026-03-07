import { Copy, FileText, LayoutTemplate } from "lucide-react";
import React from "react";

type IndexSidebarProps = {
    currentIndex: { id?: string; label: string }[];
    activeSection: string;
    onNavClick: (id?: string) => void;
};

export function IndexSidebar({ currentIndex, activeSection, onNavClick }: IndexSidebarProps) {
    return (
        <aside className="hidden w-[260px] flex-col border-l border-[#1a1a1a] xl:flex flex-shrink-0">
            <div className="terminal-main terminal-scroll p-6 pb-20">
                <h3 className="mb-6 font-mono text-sm font-semibold text-[#a5a5a5]">Index</h3>
                <div className="flex flex-col gap-6">
                    {currentIndex.map((item) => (
                        <button
                            key={item.label}
                            type="button"
                            onClick={() => onNavClick(item.id)}
                            className={`relative text-left font-mono text-sm transition-transform hover:translate-x-1 ${item.id && item.id === activeSection ? "font-bold text-[#f4f1eb]" : "text-[#7f7f7f]"
                                }`}
                        >
                            {item.id && item.id === activeSection && (
                                <div className="absolute -left-6 top-1/2 h-5 w-[2px] -translate-y-1/2 bg-[#f4f1eb]" />
                            )}
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="mt-auto pt-16">
                    <div className="flex flex-col gap-3">
                        <button className="flex items-center justify-between rounded bg-[#f4f1eb] px-4 py-3 text-sm font-bold text-[#111] transition-transform hover:-translate-y-1">
                            Get it for FREE <Copy size={16} />
                        </button>
                        <button className="flex items-center justify-between rounded bg-[#f4f1eb] px-4 py-3 text-sm font-bold text-[#111] transition-transform hover:-translate-y-1">
                            Made in Framer <LayoutTemplate size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
}
