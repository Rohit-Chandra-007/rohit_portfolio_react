import { Navigation } from "lucide-react";
import React from "react";

export function SectionComment({ label }: { label: string }) {
    return (
        <p className="terminal-section-marker__label">
            &lt;!-- {label} --&gt;
        </p>
    );
}
