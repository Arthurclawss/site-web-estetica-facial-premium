"use client";

import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { Privacy } from "@/components/Privacy";
import { BlurText } from "@/components/BlurText";
import { ContourWaveOverlay, MonogramJC } from "@/components/BrandVectors";
import { SplitText } from "@/components/SplitText";
import {
  FINAL_CTA_CONTENT,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/site-content";

export function FinalCtaFooter() {
  return (
    <>
      <section className="section-edge relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#604839,#352b28_68%)] py-12 text-cream sm:py-20 lg:py-24">
        <ContourWaveOverlay />

        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              ATENDIMENTO
            </span>

            <SplitText
              as="h2"
              mode="scroll"
              text={FINAL_CTA_CONTENT.title}
              highlightLastWords={2}
              highlightClassName="text-gold italic"
              className="mt-3 font-serif text-[1.75rem] leading-tight font-medium tracking-tight text-cream sm:mt-4 sm:text-5xl"
            />

            <BlurText
              as="p"
              mode="scroll"
              text={FINAL_CTA_CONTENT.description}
              className="mx-auto mt-3.5 max-w-xl text-base leading-relaxed text-cream/95 sm:mt-5 sm:text-lg"
            />

            <div className="mt-6 flex justify-center sm:mt-9">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.finalCta)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-espresso shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream sm:px-9 sm:py-4"
              >
                <span>{FINAL_CTA_CONTENT.cta}</span>
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-gold/20 bg-[#281f1c] pt-10 pb-20 text-cream sm:pt-12 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-serif text-6xl font-medium tracking-tight text-cream/[0.03] select-none sm:text-8xl"
        >
          Janaina Costa
        </div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="flex items-center gap-3">
            <MonogramJC className="h-9 w-9 shrink-0 text-cream" />
            <p className="text-sm leading-relaxed text-cream/90 sm:text-sm">
              {FINAL_CTA_CONTENT.footerText}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-cream/80 sm:text-sm">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-gold"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{INSTAGRAM_HANDLE}</span>
            </a>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.avaliacao)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <Phone className="h-4 w-4 text-gold" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>

            <a
              href="#"
              className="inline-flex items-center gap-1 rounded-full border border-gold/35 px-3.5 py-1.5 text-xs text-cream/85 transition-colors hover:border-gold hover:text-gold"
            >
              <span>Topo</span>
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
        <Privacy />
      </footer>
    </>
  );
}
