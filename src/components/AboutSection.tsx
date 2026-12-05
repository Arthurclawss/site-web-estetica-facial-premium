"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { LightSectionAtmosphere } from "@/components/BrandVectors";
import {
  ABOUT_CONTENT,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/site-content";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        gsap.to(".about-parallax-photo", {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      gsap.from(".about-story-item", {
        y: 32,
        opacity: 0,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-story-wrap",
          start: "top 88%",
          end: "top 38%",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="snap-section section-stage relative overflow-x-clip border-b border-gold/25 bg-sand py-20 sm:py-28"
    >
      <LightSectionAtmosphere />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="about-parallax-photo relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-gold/40 bg-cream shadow-[0_24px_60px_-24px_rgba(44,38,35,0.2)] lg:max-w-none">
            <Image
              src="/images/sobre-janaina.svg"
              alt="Dra. Janaina Costa em atendimento personalizado"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="about-story-wrap flex flex-col items-start lg:col-span-7 lg:py-8">
          <span className="about-story-item text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            01 / {ABOUT_CONTENT.tag}
          </span>

          <h2 className="about-story-item mt-4 font-serif text-3xl leading-[1.15] font-medium tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            {ABOUT_CONTENT.title}
          </h2>

          <div className="mt-7 space-y-5 text-base leading-relaxed text-espresso/80 sm:text-lg">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="about-story-item">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-story-item mt-8 w-full border-t border-espresso/12 pt-5">
            <p className="font-serif text-2xl text-gold-dark italic">
              Dra. Janaina Costa
            </p>
          </div>

          <div className="about-story-item mt-7">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.sobre)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-4 text-sm font-medium tracking-wide text-cream shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso/90"
            >
              <span>{ABOUT_CONTENT.cta}</span>
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
