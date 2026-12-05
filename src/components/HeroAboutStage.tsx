"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Check, MessageCircle } from "lucide-react";
import { BlurText } from "@/components/BlurText";
import {
  CurvedEditorialBand,
  HeroBackdropVectors,
  LightSectionAtmosphere,
} from "@/components/BrandVectors";
import { SplitText } from "@/components/SplitText";
import {
  ABOUT_CONTENT,
  HERO_CONTENT,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/site-content";

gsap.registerPlugin(ScrollTrigger);

export function HeroAboutStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const destinationRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia(stageRef);

    media.add("(width < 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-mobile-reveal", {
        y: 16,
        opacity: 0.65,
        duration: 1.3,
        stagger: 0.2,
        ease: "power2.out",
      });
    });

    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      // Progressive SVG stroke-draw animation in Hero
      const drawPaths = gsap.utils.toArray<SVGPathElement>(".hero-draw-path");
      drawPaths.forEach((path, idx) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 3.2,
          delay: 0.25 + idx * 0.25,
          ease: "power2.out",
        });
      });

      // Gentle ambient rotation on Hero orbital arcs
      gsap.to(".hero-orbital-arc", {
        rotation: 360,
        duration: 85,
        repeat: -1,
        ease: "none",
      });

      const heroSection = heroSectionRef.current;
      const portrait = portraitRef.current;
      const origin = portrait?.parentElement;
      const destination = destinationRef.current;
      const about = destination?.closest("section");
      if (!heroSection || !portrait || !origin || !destination || !about) return;

      const distanceX = () =>
        destination.getBoundingClientRect().left - origin.getBoundingClientRect().left;
      const distanceY = () =>
        destination.getBoundingClientRect().top - origin.getBoundingClientRect().top;

      // Measure the stationary columns so resizing never compounds the translation.
      const travel = gsap.timeline({
        scrollTrigger: {
          trigger: heroSection,
          start: "top 68px",
          endTrigger: about,
          end: "top 68px",
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      travel
        .to(portrait, { y: distanceY, duration: 1, ease: "sine.inOut" }, 0)
        .to(portrait, { x: distanceX, duration: 0.68, ease: "sine.inOut" }, 0.16)
        .to(portrait, { scale: 0.95, duration: 0.5, ease: "sine.inOut" }, 0)
        .to(portrait, { scale: 1, duration: 0.5, ease: "sine.inOut" }, 0.5)
        .to(".portrait-caption", { opacity: 0, duration: 0.22 }, 0.06);

      // Orbital arc vertical parallax (ambient rotation runs independently)
      gsap.to(".hero-orbital-arc", {
        y: 50,
        ease: "none",
        scrollTrigger: {
          trigger: heroSection,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={stageRef} className="relative bg-cream">
      <div className="hidden lg:block">
        <section
          ref={heroSectionRef}
          className="relative flex min-h-[calc(100vh-65px)] flex-col justify-center bg-cream pt-10 pb-12"
        >
          <HeroBackdropVectors />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-12 px-8">
            <div className="col-span-7 flex flex-col items-start">
              <span className="hero-tag inline-flex items-center rounded-full border border-gold/45 bg-sand/85 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-espresso/85 backdrop-blur-xs">
                {HERO_CONTENT.tag}
              </span>

              <SplitText
                as="h1"
                mode="mount"
                delay={0.15}
                text={HERO_CONTENT.titleLines.join(" ")}
                highlightLastWords={2}
                className="mt-6 font-serif text-5xl leading-[1.08] font-medium tracking-tight text-espresso xl:text-[3.55rem]"
              />

              <BlurText
                as="p"
                mode="mount"
                delay={0.55}
                text={HERO_CONTENT.subtitle}
                className="mt-5 max-w-xl text-lg leading-relaxed text-espresso/75"
              />

              <div className="hero-fade mt-8 flex items-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.avaliacao)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-4 text-sm font-medium tracking-wide text-cream shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso/90"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <MessageCircle className="h-4 w-4 text-gold" />
                </a>

                <a
                  href="#procedimentos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/20 bg-cream/70 px-7 py-4 text-sm font-medium tracking-wide text-espresso backdrop-blur-xs transition-all duration-300 hover:border-gold hover:bg-sand/80"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowDown className="h-4 w-4 text-gold-dark" />
                </a>
              </div>

              <ul className="hero-fade-late mt-9 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-espresso/10 pt-6 text-sm font-medium text-espresso/75">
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
            <div className="col-span-5">
              <div
                className="relative aspect-[4/5] w-full"
              >
                <div
                  ref={portraitRef}
                  className="absolute inset-0 will-change-transform"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-gold/45 bg-sand shadow-[0_28px_70px_-24px_rgba(44,38,35,0.24)]">
                    <div className="hero-image-scale hero-portrait-reveal relative h-full w-full">
                      <Image
                        src="/images/janaina-costa.jpg"
                        alt="Dra. Janaina Costa — Estética Facial e Corporal"
                        fill
                        priority
                        sizes="38vw"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="portrait-caption hero-caption-reveal absolute right-4 bottom-4 left-4 rounded-2xl border border-gold/35 bg-cream/95 px-4 py-3">
                      <p className="font-serif text-base font-medium text-espresso">
                        Dra. Janaina Costa
                      </p>
                      <div className="relative mt-0.5 h-4 overflow-hidden">
                        <p
                          className="absolute inset-0 text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark"
                        >
                          Harmonização &amp; Cuidados com a Pele
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none select-none relative z-10 mx-auto mt-10 flex w-full max-w-6xl items-center justify-between border-t border-espresso/20 px-8 pt-5">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-espresso/85">
              <span>Role para descobrir</span>
              <ArrowDown className="h-4 w-4 text-gold-dark" />
            </span>
          </div>
        </section>

        <CurvedEditorialBand />

        <section
          id="sobre"
          className="relative flex min-h-[calc(100vh-65px)] flex-col justify-center overflow-x-clip bg-sand py-20"
        >
          <LightSectionAtmosphere />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-12 px-8">
            <div className="col-span-5">
              <div
                ref={destinationRef}
                aria-hidden="true"
                className="relative aspect-[4/5] w-full"
              >
                <Image
                  src="/images/janaina-costa.jpg"
                  alt=""
                  fill
                  sizes="38vw"
                  className="hidden motion-reduce:block rounded-[2rem] border border-gold/45 object-cover object-top"
                />
              </div>
            </div>

            <div className="col-span-7 flex flex-col items-start pl-4">
              <SplitText as="span" className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark" text={ABOUT_CONTENT.tag} />

              <SplitText
                as="h2"
                mode="scroll"
                text={ABOUT_CONTENT.title}
                highlightLastWords={2}
                className="mt-4 font-serif text-4xl leading-[1.15] font-medium tracking-tight text-espresso xl:text-[2.75rem]"
              />

              <div className="mt-6 space-y-5 text-lg leading-relaxed text-espresso/80">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <BlurText key={idx} as="p" mode="scroll" text={paragraph} />
                ))}
              </div>

              <div className="mt-8 w-full border-t border-espresso/15 pt-5">
                <p className="font-serif text-2xl text-gold-dark italic">
                  Dra. Janaina Costa
                </p>
              </div>

              <div className="mt-7">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.sobre)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-4 text-sm font-medium tracking-wide text-cream shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso/90"
                >
                  <span>{ABOUT_CONTENT.cta}</span>
                  <MessageCircle className="h-4 w-4 text-gold" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Mobile Stacked Hero + About */}
      <div className="lg:hidden">
        <section className="relative overflow-hidden bg-cream pt-8 pb-14">
          <HeroBackdropVectors />
          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
            <div className="hero-mobile-reveal mx-auto max-w-md">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-gold/45 bg-sand shadow-[0_24px_60px_-24px_rgba(44,38,35,0.2)]">
                <Image
                  src="/images/janaina-costa.jpg"
                  alt="Dra. Janaina Costa — Estética Facial e Corporal"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-top"
                />
                <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-gold/35 bg-cream/90 px-4 py-3 backdrop-blur-md">
                  <p className="font-serif text-base font-medium text-espresso">
                    Dra. Janaina Costa
                  </p>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark">
                    Harmonização &amp; Cuidados com a Pele
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start">
              <span className="hero-tag inline-flex items-center rounded-full border border-gold/45 bg-sand/85 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-espresso/85">
                {HERO_CONTENT.tag}
              </span>
              <SplitText
                as="h1"
                mode="mount"
                delay={0.15}
                text={HERO_CONTENT.titleLines.join(" ")}
                highlightLastWords={2}
                className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-espresso sm:text-5xl"
              />
              <BlurText
                mode="mount"
                delay={0.65}
                text={HERO_CONTENT.subtitle}
                className="mt-4 text-base leading-relaxed text-espresso/75"
              />
              <div className="hero-fade mt-7 flex w-full flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.avaliacao)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-4 text-sm font-medium text-cream"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <MessageCircle className="h-4 w-4 text-gold" />
                </a>
                <a
                  href="#procedimentos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/20 bg-cream/70 px-7 py-4 text-sm font-medium text-espresso"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowDown className="h-4 w-4 text-gold-dark" />
                </a>
              </div>
              <ul className="hero-fade mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-espresso/10 pt-5 text-xs font-medium text-espresso/75">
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
          </div>
        </section>

        <CurvedEditorialBand />

        <section
          id="sobre-mobile"
          className="relative overflow-hidden bg-sand py-16"
        >
          <LightSectionAtmosphere />
          <div data-scroll-reveal className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
            <SplitText as="span" className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark" text={ABOUT_CONTENT.tag} />
            <SplitText
              text={ABOUT_CONTENT.title}
              highlightLastWords={2}
              className="mt-3 font-serif text-3xl leading-tight font-medium text-espresso sm:text-4xl"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-espresso/80">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <BlurText key={idx} text={p} />
              ))}
            </div>
            <div className="mt-7 border-t border-espresso/15 pt-4">
              <p className="font-serif text-2xl text-gold-dark italic">
                Dra. Janaina Costa
              </p>
            </div>
            <div className="mt-6">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.sobre)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-4 text-sm font-medium text-cream"
              >
                <span>{ABOUT_CONTENT.cta}</span>
                <MessageCircle className="h-4 w-4 text-gold" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
