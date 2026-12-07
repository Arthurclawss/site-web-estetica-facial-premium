"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SMOOTH_ANCHOR_EASE = (t: number) =>
  Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function SmoothScrollProvider() {
  useEffect(() => {
    const refreshTriggers = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) refreshTriggers();
    });
    window.addEventListener("load", refreshTriggers);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        lerp: 0.065,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        syncTouch: true,
        syncTouchLerp: 0.15,
        touchMultiplier: 1,
        allowNestedScroll: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const update = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);

      // Smooth anchor navigation via Lenis
      const handleAnchorClick = (e: MouseEvent) => {
        if (window.innerWidth < 1024) return;
        const target = (e.target as HTMLElement | null)?.closest("a[href^='#']");
        if (!target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const href = target.getAttribute("href");
        if (!href) return;

        if (href === "#") {
          e.preventDefault();
          lenis.scrollTo(0, {
            duration: 1.65,
            easing: SMOOTH_ANCHOR_EASE,
          });
          return;
        }

        const section = document.querySelector<HTMLElement>(href);
        if (section) {
          e.preventDefault();
          lenis.scrollTo(section, {
            duration: 1.65,
            easing: SMOOTH_ANCHOR_EASE,
          });
        }
      };

      document.addEventListener("click", handleAnchorClick);

      return () => {
        document.removeEventListener("click", handleAnchorClick);
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      window.removeEventListener("load", refreshTriggers);
      media.revert();
    };
  }, []);

  return null;
}
