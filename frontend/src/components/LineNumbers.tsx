import React from "react";

export function LineNumbers({ count = 200 }: { count?: number }) {
    return (
        <div className="terminal-line-numbers hidden md:flex" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
                <span key={i + 1} className="leading-8 text-white/20">{i + 1}</span>
            ))}
        </div>
    );
}
