"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface SplitTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  mode?: "scroll" | "mount" | "inView";
  delay?: number;
  highlightLastWords?: number;
  highlightClassName?: string;
}

export function SplitText({
  text,
  as: Tag = "h2",
  className = "",
  mode = "scroll",
  delay = 0,
  highlightLastWords = 0,
  highlightClassName = "text-gold-dark italic",
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const words = text.split(" ");
  const highlightStart =
    highlightLastWords > 0
      ? Math.max(words.length - highlightLastWords, 0)
      : words.length;

  useLayoutEffect(() => {
    if (mode === "mount") return;

    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(".split-word-inner");

      gsap.set(targets, { yPercent: 110, opacity: 0 });
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(targets, {
                yPercent: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.04,
                delay,
                ease: "power3.out",
                overwrite: true,
              });
            } else {
              gsap.to(targets, {
                yPercent: 110,
                opacity: 0,
                duration: 0.45,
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
      {words.map((word, idx) => {
        const isHighlighted = idx >= highlightStart;
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em]"
          >
            <span
              style={
                isMount
                  ? { animationDelay: `${(delay + idx * 0.085).toFixed(3)}s` }
                  : undefined
              }
              className={`split-word-inner inline-block will-change-transform ${
                isMount ? "hero-split-word" : ""
              } ${isHighlighted ? highlightClassName : ""}`}
            >
              {word}
              {idx < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
