"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MessageCircle } from "lucide-react";
import { LightSectionAtmosphere } from "@/components/BrandVectors";
import { MobileCarousel } from "@/components/MobileCarousel";
import { ProcedureIcon } from "@/components/ProcedureIcon";
import { BlurText } from "@/components/BlurText";
import { SplitText } from "@/components/SplitText";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  PROCEDURES_CONTENT,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/site-content";

gsap.registerPlugin(ScrollTrigger);

export function ProceduresSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia(sectionRef);

    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      const progressBar = progressBarRef.current;
      if (!track || !section || !progressBar) return;

      section.dataset.horizontal = "";
      const getDistance = () => Math.max(track.scrollWidth - section.clientWidth, 0);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 68px",
          end: () => `+=${Math.max(getDistance() * 1.28, 600)}`,
          pin: true,
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(track, { x: () => -getDistance(), ease: "none" }, 0)
        .fromTo(progressBar, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);

      return () => {
        delete section.dataset.horizontal;
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section
      id="procedimentos"
      ref={sectionRef}
      className="procedures section-blend relative overflow-hidden bg-cream py-12 sm:py-16 lg:py-24"
    >
      <LightSectionAtmosphere />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
          <div data-scroll-reveal className="max-w-2xl">
            <SplitText as="span" className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark" text={PROCEDURES_CONTENT.tag} />
            <SplitText
              as="h2"
              mode="scroll"
              text={PROCEDURES_CONTENT.title}
              highlightLastWords={3}
              className="mt-2.5 font-serif text-[1.75rem] leading-tight font-medium tracking-tight text-espresso sm:text-4xl lg:mt-3 lg:text-[2.75rem]"
            />
          </div>

          <div className="procedures-hint hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            <span>Role para explorar os protocolos</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        <div className="procedures-progress mt-6 hidden h-[2px] w-full overflow-hidden rounded-full bg-espresso/10">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-gold-dark via-gold to-espresso"
          />
        </div>
      </div>

      {/* Mobile Swipe Carousel */}
      <div className="relative z-10 mt-6 lg:hidden">
        <MobileCarousel ariaLabel="Protocolos de estética">
          {PROCEDURES_CONTENT.items.map((item) => (
            <SpotlightCard
              key={item.id}
              href={buildWhatsAppUrl(
                `Olá, Dra. Janaina! Gostaria de saber mais sobre ${item.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[245px] h-full flex-col justify-between rounded-[1.75rem] border border-gold/45 bg-gradient-to-br from-[#fffaf3] via-[#faf0e3] to-[#ead4bc] p-6 ring-1 ring-inset ring-white/45 shadow-[0_16px_38px_-24px_rgba(44,38,35,0.2)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <ProcedureIcon id={item.id} />
                  <span className="font-serif text-lg font-medium tracking-wider text-gold-dark">
                    {item.number}
                  </span>
                </div>

                <SplitText as="h3" mode="inView" text={item.title} className="mt-4 font-serif text-2xl font-medium text-espresso sm:text-2xl" />

                <BlurText mode="inView" text={item.description} className="mt-2.5 text-base leading-relaxed text-espresso" />
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso/85">
                <span>Saiba mais</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold-dark" />
              </div>
            </SpotlightCard>
          ))}

          <div className="flex min-h-[245px] h-full flex-col justify-between rounded-[1.75rem] border border-gold/45 bg-espresso p-6 text-cream shadow-[0_18px_42px_-22px_rgba(44,38,35,0.32)]">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                ATENDIMENTO PERSONALIZADO
              </span>
              <h3 className="mt-3 font-serif text-2xl leading-tight font-medium text-cream">
                Não sabe por onde começar?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cream/80">
                Converse com a Dra. Janaina para definir o protocolo mais seguro e natural para o seu objetivo.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.procedimentoIdeal)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-xs font-semibold tracking-wide text-espresso"
            >
              <span>{PROCEDURES_CONTENT.cta}</span>
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </MobileCarousel>
      </div>

      {/* Desktop Horizontal Scroll Track */}
      <div className="procedures-track-wrap relative z-10 mx-auto mt-10 hidden w-full max-w-6xl px-5 sm:px-8 lg:block">
        <div
          ref={trackRef}
          className="procedures-track grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {PROCEDURES_CONTENT.items.map((item) => (
            <SpotlightCard
              key={item.id}
              data-scroll-reveal="mobile"
              href={buildWhatsAppUrl(
                `Olá, Dra. Janaina! Gostaria de saber mais sobre ${item.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[300px] flex-col justify-between rounded-[2rem] border border-gold/45 bg-gradient-to-br from-[#fffaf3] via-[#faf0e3] to-[#ead4bc] p-7 ring-1 ring-inset ring-white/45 shadow-[0_20px_45px_-28px_rgba(44,38,35,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_26px_55px_-22px_rgba(44,38,35,0.28)] active:-translate-y-1 sm:p-8 procedures-card"
            >
              <div>
                <div className="flex items-center justify-between">
                  <ProcedureIcon id={item.id} />
                  <span className="font-serif text-xl font-medium tracking-wider text-gold-dark transition-colors duration-300 group-hover:text-gold-dark">
                    {item.number}
                  </span>
                </div>

                <SplitText as="h3" mode="inView" text={item.title} className="mt-6 font-serif text-2xl font-medium text-espresso sm:text-[1.65rem]" />

                <BlurText mode="inView" text={item.description} className="mt-3 text-base leading-relaxed text-espresso/90" />
              </div>

              <div className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso/80 transition-colors duration-300 group-hover:text-espresso">
                <span>Saiba mais</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold-dark transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </SpotlightCard>
          ))}

          <div className="procedures-card procedures-track-cta hidden min-h-[300px] flex-col justify-between rounded-[2rem] border border-gold/45 bg-espresso p-8 text-cream shadow-[0_24px_55px_-24px_rgba(44,38,35,0.35)]">
            <div>
              <SplitText as="span" mode="inView" className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold" text="ATENDIMENTO PERSONALIZADO" />
              <SplitText as="h3" mode="inView" className="mt-4 font-serif text-3xl leading-tight font-medium text-cream" text="Não sabe por onde começar?" />
              <BlurText mode="inView" className="mt-3 text-sm leading-relaxed text-cream/80" text="Converse com a Dra. Janaina para definir o protocolo mais seguro e natural para o seu objetivo." />
            </div>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.procedimentoIdeal)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-semibold tracking-wide text-espresso transition-all duration-300 hover:bg-cream"
            >
              <span>{PROCEDURES_CONTENT.cta}</span>
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="procedures-static-cta mt-10 flex justify-center">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.procedimentoIdeal)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-4 text-sm font-medium tracking-wide text-cream shadow-sm transition-all duration-300 hover:bg-espresso/90"
          >
            <span>{PROCEDURES_CONTENT.cta}</span>
            <MessageCircle className="h-4 w-4 text-gold" />
          </a>
        </div>
      </div>
    </section>
  );
}
