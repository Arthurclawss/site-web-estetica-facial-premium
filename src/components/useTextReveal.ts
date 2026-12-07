import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export function useTextReveal(
  effect: "split" | "blur",
  mode: "mount" | "scroll",
  text: string,
  delay: number,
) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || mode === "mount") return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const words = element.querySelectorAll("[data-word]");
      const split = effect === "split";
      const animations: Animation[] = [];
      const reveal = () => {
        const step = Math.min(split ? 38 : 16, 260 / Math.max(words.length - 1, 1));
        words.forEach((word, index) => {
          const start = {
            opacity: 0,
            transform: split ? "translateY(8px)" : "translateY(4px)",
            ...(!split ? { filter: "blur(4px)" } : {}),
          };
          animations.push(word.animate([start, {
            opacity: 1,
            transform: "none",
            filter: "none",
          }], {
            duration: 640,
            delay: Math.min(delay * 1000, 150) + index * step,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          }));
        });
      };

      // Keep the text in the layout while waiting for its first entrance.
      element.style.opacity = "0";
      let observer: IntersectionObserver;
      const show = () => {
        observer.disconnect();
        window.removeEventListener("resize", observe);
        reveal();
        element.style.removeProperty("opacity");
      };

      function observe() {
        observer?.disconnect();
        // Pinned cards enter sideways. An expanded FAQ answer is already requested.
        const inset = element?.closest(".procedures-track, #duvidas, [data-carousel-track]")
          ? 0
          : Math.round(window.innerHeight * 0.28);
        observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) show();
        }, { rootMargin: "0px 0px -" + inset + "px 0px" });
        if (element) observer.observe(element);
      }

      observe();
      window.addEventListener("resize", observe);
      return () => {
        window.removeEventListener("resize", observe);
        observer.disconnect();
        element.style.removeProperty("opacity");
        animations.forEach((animation) => animation.cancel());
      };
    });

    return () => media.revert();
  }, [delay, effect, mode, text]);

  return ref;
}
