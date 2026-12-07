"use client";

import {
  Children,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobileCarouselProps {
  children: ReactNode;
  ariaLabel: string;
  tabs?: string[];
  slideClassName?: string;
  trackClassName?: string;
  showCounter?: boolean;
}

export function MobileCarousel({
  children,
  ariaLabel,
  tabs,
  slideClassName = "w-[84vw] max-w-[330px] shrink-0 snap-start",
  trackClassName = "flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth px-5 pb-2 no-scrollbar sm:px-8",
  showCounter = true,
}: MobileCarouselProps) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const childrenEls = Array.from(track.children) as HTMLElement[];
    if (childrenEls.length === 0) return;

    const trackLeft = track.getBoundingClientRect().left;
    let closestIdx = 0;
    let minDistance = Infinity;

    childrenEls.forEach((el, idx) => {
      const distance = Math.abs(el.getBoundingClientRect().left - trackLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", onScroll);
    };
  }, [handleScroll]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, slides.length - 1));
    const target = track.children[clamped] as HTMLElement | undefined;
    if (!target) return;

    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({
      left: target.offsetLeft - padLeft,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  };

  return (
    <div role="region" aria-roledescription="carrossel" aria-label={ariaLabel}>
      {tabs && tabs.length === slides.length && (
        <div className="mb-4 flex items-center justify-center gap-2 px-5">
          {tabs.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => goTo(idx)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? "border border-gold/60 bg-espresso text-cream shadow-xs"
                    : "border border-espresso/15 bg-cream/80 text-espresso/75 hover:text-espresso"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      )}

      <div ref={trackRef} data-carousel-track className={trackClassName}>
        {slides.map((slide, idx) => (
          <div key={idx} className={slideClassName}>
            {slide}
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <div className="mt-4 flex items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Ir para item ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "w-6 bg-espresso" : "w-1.5 bg-espresso/25"
                  }`}
                />
              );
            })}
            {showCounter && (
              <span className="ml-2 text-[11px] font-semibold tracking-wider text-espresso/60">
                {activeIndex + 1}/{slides.length}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Item anterior"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-espresso/15 bg-cream/85 text-espresso transition-opacity disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === slides.length - 1}
              aria-label="Próximo item"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-espresso/15 bg-cream/85 text-espresso transition-opacity disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
