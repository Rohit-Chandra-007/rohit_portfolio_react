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
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            {
              autoAlpha: 0,
              y: 50,
              clipPath: "inset(0 0 100% 0)"
            },
            {
              autoAlpha: 1,
              y: 0,
              clipPath: "inset(0 0 0% 0)",
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse",
                scroller: ".terminal-main"
              },
            }
          );
        });

        const watermark = document.querySelector('.terminal-since-watermark');
        if (watermark) {
          gsap.to(watermark, {
            x: -200,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              scroller: ".terminal-main"
            }
          });
        }
      }, scopeRef.current!);

      cleanup = () => context.revert();
    })();

    return () => {
      cleanup?.();
    };
  }, [scopeRef, ...dependencies]);
}
