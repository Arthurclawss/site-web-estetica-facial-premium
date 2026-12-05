"use client";

import { ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { LightSectionAtmosphere } from "@/components/BrandVectors";
import { BlurText } from "@/components/BlurText";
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
      className="relative overflow-hidden bg-sand py-20 sm:py-24 lg:flex lg:min-h-[calc(100vh-65px)] lg:flex-col lg:justify-center"
    >
      <LightSectionAtmosphere />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SplitText as="span" className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark" text={LOCATIONS_CONTENT.tag} />
          <SplitText
            as="h2"
            mode="scroll"
            text={LOCATIONS_CONTENT.title}
            highlightLastWords={2}
            className="mt-3 font-serif text-3xl leading-tight font-medium tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {LOCATIONS_CONTENT.items.map((loc, idx) => (
            <SpotlightCard
              as="div"
              key={loc.id}
              initial={{ opacity: 0, x: idx === 0 ? -56 : 56, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              className="flex flex-col justify-between rounded-[2rem] border border-gold/30 bg-cream p-8 shadow-[0_18px_45px_-28px_rgba(44,38,35,0.16)] transition-colors duration-300 hover:border-gold sm:p-10"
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
                <div className="mt-5 space-y-3 border-t border-espresso/10 pt-5 text-sm leading-relaxed text-espresso/75">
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
