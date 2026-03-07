import { FileText, Github, Linkedin, Instagram } from "lucide-react";
import React from "react";

export function StatsBar() {
    return (
        <div className="terminal-statsbar">
            <span>Designed scalable systems, engineered robust APIs</span>
            <div className="flex items-center gap-4">
                <a href="https://github.com/Rohit-Chandra-007" target="_blank" rel="noreferrer" className="hover:text-[#f4f1eb]">
                    <Github size={16} />
                </a>
                <a href="https://www.linkedin.com/in/rohit-chandra-jan13/" target="_blank" rel="noreferrer" className="hover:text-[#f4f1eb]">
                    <Linkedin size={16} />
                </a>
            </div>
        </div>
    );
}
