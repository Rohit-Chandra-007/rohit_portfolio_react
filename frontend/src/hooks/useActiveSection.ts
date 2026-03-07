import { useEffect, useState } from "react";
import type { RefObject } from "react";

export function useActiveSection(
    rootRef: RefObject<HTMLElement | null>,
    sectionIds: string[],
    defaultSectionId?: string
) {
    const [activeSection, setActiveSection] = useState(defaultSectionId ?? "");

    useEffect(() => {
        if (!rootRef.current || sectionIds.length === 0) return;

        const sections = sectionIds
            .map((id) => rootRef.current?.querySelector<HTMLElement>(`#${id}`))
            .filter((el): el is HTMLElement => Boolean(el));

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleEntries = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visibleEntries[0]?.target.id) {
                    setActiveSection(visibleEntries[0].target.id);
                }
            },
            {
                root: rootRef.current,
                rootMargin: "-20% 0px -55% 0px",
                threshold: [0.2, 0.35, 0.55],
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, [rootRef, sectionIds]);

    return { activeSection, setActiveSection };
}
