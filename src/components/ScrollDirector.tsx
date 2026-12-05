"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollDirector() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
      },
      ({ conditions }) => {
        if (!conditions?.motion) return;

        const desktop = conditions.desktop;
        const atmospheres = gsap.utils.toArray<HTMLElement>(".atmosphere-layer");

        atmospheres.forEach((layer) => {
          if (!layer.getClientRects().length) return;

          const distance = desktop ? 24 : 10;
          gsap.fromTo(
            layer,
            { y: -distance },
            {
              y: distance,
              ease: "none",
              scrollTrigger: {
                trigger: layer.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        });
      }
    );

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(frame);
      media.revert();
    };
  }, []);

  return null;
}
