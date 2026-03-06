import { useEffect } from "react";
import type { RefObject } from "react";

export function useGsapReveal(scopeRef: RefObject<HTMLElement | null>, dependencies: unknown[] = []) {
  useEffect(() => {
    if (typeof window === "undefined" || !scopeRef.current) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cleanup: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element, index) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 44 },
            {
              autoAlpha: 1,
              delay: index * 0.06,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: element,
                start: "top 92%",
                toggleActions: "play none none reverse",
              },
              y: 0,
            }
          );
        });
      }, scopeRef.current);

      cleanup = () => context.revert();
    })();

    return () => {
      cleanup?.();
    };
  }, [scopeRef, ...dependencies]);
}
