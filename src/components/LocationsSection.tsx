"use client";

import { ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { LightSectionAtmosphere } from "@/components/BrandVectors";
import { BlurText } from "@/components/BlurText";
import { MobileCarousel } from "@/components/MobileCarousel";
import { SplitText } from "@/components/SplitText";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  LOCATIONS_CONTENT,
  LUXURY_EASE,
  buildWhatsAppUrl,
} from "@/data/site-content";

export function LocationsSection() {
  return (
    <section
      id="locais"
      className="relative overflow-hidden bg-sand py-12 sm:py-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.35fr)] lg:items-center lg:gap-10 lg:px-[max(2rem,calc((100%-68rem)/2))] lg:py-24"
    >
      <LightSectionAtmosphere />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-0">
        <div className="mx-auto max-w-2xl text-center lg:text-left">
          <SplitText as="span" className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark" text={LOCATIONS_CONTENT.tag} />
          <SplitText
            as="h2"
            mode="scroll"
            text={LOCATIONS_CONTENT.title}
            highlightLastWords={2}
            className="mt-2.5 font-serif text-[1.75rem] leading-tight font-medium tracking-tight text-espresso sm:text-4xl lg:mt-3 lg:text-[2.75rem]"
          />
        </div>
      </div>

      {/* Mobile Locations Carousel with Quick City Tabs */}
      <div className="relative z-10 mt-6 md:hidden">
        <MobileCarousel
          ariaLabel="Unidades de atendimento"
          tabs={LOCATIONS_CONTENT.items.map((loc) => loc.city)}
          slideClassName="w-[86vw] max-w-[380px] shrink-0 snap-start"
          showCounter={false}
        >
          {LOCATIONS_CONTENT.items.map((loc) => (
            <SpotlightCard
              as="div"
              key={loc.id}
              className="flex h-full flex-col justify-between rounded-[1.75rem] border border-gold/35 bg-[#fffaf3] p-6 shadow-[0_16px_38px_-24px_rgba(44,38,35,0.16)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center rounded-full border border-gold/45 bg-sand/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    {loc.regionLabel}
                  </span>
                  <MapPin className="h-4 w-4 text-gold-dark" />
                </div>
                <SplitText as="h3" className="mt-4 font-serif text-2xl font-medium text-espresso" text={loc.city} />
                <BlurText className="mt-1 text-sm font-medium text-espresso/90" text={loc.clinic} />
                <div className="mt-4 space-y-2.5 border-t border-espresso/10 pt-4 text-sm leading-relaxed text-espresso">
                  {loc.address && (
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                      <span>{loc.address}</span>
                    </p>
                  )}
                  <p className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span>{loc.hours}</span>
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(loc.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-medium tracking-wide text-cream"
                >
                  <span>{loc.cta}</span>
                  <MessageCircle className="h-4 w-4 text-gold" />
                </a>
                {loc.address && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${loc.clinic}, ${loc.address}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark"
                  >
                    <span>Traçar rota</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </SpotlightCard>
          ))}
        </MobileCarousel>
      </div>

      {/* Desktop Grid */}
      <div className="relative z-10 mx-auto hidden w-full max-w-6xl px-5 sm:px-8 lg:px-0 md:block">
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-0">
          {LOCATIONS_CONTENT.items.map((loc, idx) => (
            <SpotlightCard
              as="div"
              key={loc.id}
              initial={{ opacity: 0, x: idx === 0 ? -56 : 56, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              className="flex flex-col justify-between rounded-[2rem] border border-gold/30 bg-[#fffaf3] p-8 shadow-[0_18px_45px_-28px_rgba(44,38,35,0.16)] transition-colors duration-300 hover:border-gold sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center rounded-full border border-gold/45 bg-sand/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    {loc.regionLabel}
                  </span>
                  <MapPin className="h-5 w-5 text-gold-dark" />
                </div>
                <SplitText as="h3" className="mt-6 font-serif text-3xl font-medium text-espresso" text={loc.city} />
                <BlurText className="mt-2 text-base font-medium text-espresso/90" text={loc.clinic} />
                <div className="mt-5 space-y-3 border-t border-espresso/10 pt-5 text-base leading-relaxed text-espresso/90">
                  {loc.address && (
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <BlurText as="span" text={loc.address} />
                    </p>
                  )}
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <BlurText as="span" text={loc.hours} />
                  </p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl(loc.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition-all duration-300 hover:bg-espresso/90 sm:w-auto"
                >
                  <span>{loc.cta}</span>
                  <MessageCircle className="h-4 w-4 text-gold" />
                </a>
                {loc.address && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${loc.clinic}, ${loc.address}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark transition-colors hover:text-espresso"
                  >
                    <span>Traçar rota</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
