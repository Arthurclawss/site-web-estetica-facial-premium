"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BlurText } from "@/components/BlurText";
import { SplitText } from "@/components/SplitText";
import {
  LUXURY_EASE,
  VIP_CONTENT,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/site-content";

export function VipBannerSection() {
  return (
    <section className="relative overflow-hidden bg-espresso py-20 text-cream sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="relative overflow-hidden rounded-[2rem] border border-gold/35 bg-cream/5 px-6 py-12 text-center backdrop-blur-xs sm:px-12 sm:py-16"
        >
          <div className="relative mx-auto max-w-2xl">
            <span className="shiny-gold-text inline-block text-xs font-semibold uppercase tracking-[0.24em]">
              {VIP_CONTENT.tag}
            </span>

            <SplitText
              as="h2"
              mode="scroll"
              text={VIP_CONTENT.title}
              highlightLastWords={2}
              highlightClassName="text-gold italic"
              className="mt-4 font-serif text-3xl leading-tight font-medium tracking-tight text-cream sm:text-4xl lg:text-[2.75rem]"
            />

            <BlurText
              as="p"
              mode="scroll"
              text={VIP_CONTENT.description}
              className="mt-4 text-base leading-relaxed text-cream/80 sm:text-lg"
            />

            <div className="mt-8 flex justify-center">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.listaVip)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-espresso shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream"
              >
                <span>{VIP_CONTENT.cta}</span>
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
