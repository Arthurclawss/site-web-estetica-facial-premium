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
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const refreshTriggers = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    if (prefersReduced) {
      document.fonts?.ready.then(refreshTriggers);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });

    lenis.scrollTo(0, { immediate: true });
    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) refreshTriggers();
    });
    window.addEventListener("load", refreshTriggers);

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a[href^='#']");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;

      e.preventDefault();
      if (href === "#") {
        lenis.scrollTo(0, {
          duration: 1.65,
          easing: SMOOTH_ANCHOR_EASE,
        });
        return;
      }

      const section = document.querySelector(href);
      if (section) {
        lenis.scrollTo(section as HTMLElement, {
          offset: -68,
          duration: 1.65,
          easing: SMOOTH_ANCHOR_EASE,
        });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelled = true;
      window.removeEventListener("load", refreshTriggers);
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
}
