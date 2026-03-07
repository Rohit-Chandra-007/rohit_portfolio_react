import React from "react";
import { useClock } from "../hooks/useClock";

export function TopBar() {
    const time = useClock();

    return (
        <div className="terminal-topbar">
            <div className="flex h-full items-center">
                <span className="w-60 px-5 text-sm font-semibold text-[#a5a5a5]">Welcome to my world!</span>
                <div className="flex h-full items-center">
                    <div className="terminal-top-tab active">rohit.info</div>
                </div>
            </div>
            <div className="flex px-4 items-center gap-4 font-mono text-xs text-[#a5a5a5]">
                <div className="flex items-center gap-2 rounded-full border border-[#2e2e2e] bg-[#1a1a1a] px-3 py-1 text-[#a5a5a5]">
                    <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                    Open to new work
                </div>
                <span>Noida, India</span>
                <span className="opacity-50">•</span>
                <span>My time: {time}</span>
            </div>
        </div>
    );
}
