"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface BlurTextProps {
  text: string;
  as?: "h2" | "h3" | "p" | "span";
  className?: string;
  mode?: "scroll" | "mount" | "inView";
  delay?: number;
}

export function BlurText({
  text,
  as: Tag = "p",
  className = "",
  mode = "scroll",
  delay = 0,
}: BlurTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useLayoutEffect(() => {
    if (mode === "mount") return;

    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(".blur-word-item");

      gsap.set(targets, { opacity: 0, filter: "blur(8px)", yPercent: 65 });
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(targets, {
                opacity: 1,
                filter: "blur(0px)",
                yPercent: 0,
                duration: 0.8,
                stagger: 0.022,
                delay,
                ease: "power3.out",
                overwrite: true,
              });
            } else {
              gsap.to(targets, {
                opacity: 0,
                filter: "blur(8px)",
                yPercent: 65,
                duration: 0.4,
                ease: "power2.in",
                overwrite: true,
              });
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, containerRef);

    return () => ctx.revert();
  }, [mode, delay, text]);

  const isMount = mode === "mount";

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.04em]"
        >
          <span
            style={
              isMount
                ? { animationDelay: `${(delay + idx * 0.032).toFixed(3)}s` }
                : undefined
            }
            className={`blur-word-item inline-block will-change-[transform,opacity] ${
              isMount ? "hero-blur-word" : ""
            }`}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
