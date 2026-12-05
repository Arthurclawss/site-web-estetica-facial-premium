"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { HeroBackdropVectors } from "@/components/BrandVectors";
import {
  HERO_CONTENT,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/site-content";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.from(".hero-tag", {
        y: 18,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".hero-reveal-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.95,
            stagger: 0.11,
          },
          "-=0.45"
        )
        .from(
          ".hero-fade",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
          },
          "-=0.55"
        )
        .from(
          ".hero-image-scale",
          {
            scale: 1.08,
            opacity: 0,
            duration: 1.15,
          },
          0.15
        );

      gsap.to(".hero-orbital-arc", {
        y: 45,
        rotation: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-cream pt-8 pb-14 sm:pt-12 sm:pb-20"
    >
      <HeroBackdropVectors />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <span className="hero-tag inline-flex items-center rounded-full border border-gold/45 bg-sand/85 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-espresso/85 backdrop-blur-xs">
            {HERO_CONTENT.tag}
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-espresso sm:text-5xl lg:text-[3.55rem]">
            {HERO_CONTENT.titleLines.map((line, index) => {
              const isLast = index === HERO_CONTENT.titleLines.length - 1;
              return (
                <span key={index} className="block overflow-hidden pb-1">
                  <span
                    className={`hero-reveal-line block ${
                      isLast ? "text-gold-dark italic" : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              );
            })}
          </h1>

          <p className="hero-fade mt-5 max-w-xl text-base leading-relaxed text-espresso/75 sm:text-lg">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="hero-fade mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.avaliacao)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-4 text-sm font-medium tracking-wide text-cream shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso/90"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </a>

            <a
              href="#procedimentos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/20 bg-cream/70 px-7 py-4 text-sm font-medium tracking-wide text-espresso backdrop-blur-xs transition-all duration-300 hover:border-gold hover:bg-sand/80"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowDown className="h-4 w-4 text-gold-dark" />
            </a>
          </div>

          <ul className="hero-fade mt-9 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-espresso/10 pt-6 text-xs font-medium text-espresso/75 sm:text-sm">
            {HERO_CONTENT.seals.map((seal) => (
              <li key={seal} className="inline-flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold/25 text-gold-dark">
                  <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                </span>
                <span>{seal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-gold/45 bg-sand shadow-[0_28px_70px_-24px_rgba(44,38,35,0.22)]">
              <div className="hero-image-scale relative h-full w-full">
                <Image
                  src="/images/hero-janaina.svg"
                  alt="Dra. Janaina Costa — Estética Facial e Corporal"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="hero-fade absolute right-4 bottom-4 left-4 rounded-2xl border border-gold/35 bg-cream/85 px-4 py-3 backdrop-blur-md">
                <p className="font-serif text-base font-medium text-espresso">
                  Dra. Janaina Costa
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark">
                  Harmonização &amp; Cuidados com a Pele
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 flex max-w-6xl items-center justify-between border-t border-espresso/10 px-5 pt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-espresso/55 sm:px-8">
        <a
          href="#sobre"
          className="inline-flex items-center gap-2 transition-colors hover:text-espresso"
        >
          <span>Role para descobrir</span>
          <ArrowDown className="h-3.5 w-3.5 text-gold-dark" />
        </a>
        <span>01 / 06</span>
      </div>
    </section>
  );
}
