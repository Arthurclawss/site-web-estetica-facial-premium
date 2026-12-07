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
    <section className="section-edge relative overflow-hidden bg-[#2b211e] py-10 text-cream sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_25%,#674c39_0%,transparent_55%),radial-gradient(ellipse_at_88%_90%,#513a30_0%,transparent_52%)]"
      >
        {["-top-24 -left-24 lg:-top-48 lg:-left-40", "-right-24 -bottom-24 rotate-180 lg:-right-40 lg:-bottom-48"].map((position) => (
          <div
            key={position}
            className={`ambient-curve absolute aspect-square w-[clamp(22rem,46vw,54rem)] ${position}`}
          >
            {[0, 1, 2, 3].map((ring) => (
              <span
                key={ring}
                className="absolute rounded-[50%] border border-gold/25"
                style={{
                  inset: `${ring * 3}% ${14 + ring * 2}%`,
                  transform: `rotate(${38 + ring * 6}deg)`,
                }}
              />
            ))}
            <span className="absolute top-[32%] left-[37%] size-2 rotate-45 bg-gold/80 shadow-[0_0_16px_3px_#d2ad7955]" />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="relative grid items-center overflow-hidden rounded-[1.75rem] border border-gold/50 bg-linear-to-br from-[#574337] via-[#40332e] to-[#302622] px-5 py-7 text-center shadow-xl sm:rounded-[2rem] sm:px-10 sm:py-12 lg:grid-cols-[32%_1fr] lg:gap-12 lg:py-16 lg:pr-14 lg:text-left"
        >
          <div aria-hidden="true" className="pointer-events-none relative flex items-center justify-center gap-4 text-gold lg:h-full lg:border-r lg:border-gold/30 lg:pr-10">
            <span className="h-px w-14 bg-linear-to-r from-transparent to-gold/70 lg:hidden" />
            <div className="relative grid h-16 w-14 place-items-center rounded-[50%] border border-gold/70 lg:h-52 lg:w-40">
              <span className="absolute inset-1 rounded-[50%] border border-gold/30 lg:inset-2" />
              <span className="absolute -inset-2 -rotate-[28deg] rounded-[50%] border border-gold/25 lg:-inset-5" />
              <span className="pr-1 font-serif text-3xl leading-none tracking-[-0.1em] lg:text-8xl">JC</span>
              <span className="absolute -top-1 size-2 rotate-45 bg-gold" />
              <span className="absolute -bottom-1 size-2 rotate-45 bg-gold" />
            </div>
            <span className="h-px w-14 bg-linear-to-l from-transparent to-gold/70 lg:hidden" />
          </div>
          <div className="relative mx-auto mt-5 max-w-2xl lg:mt-0">
            <span className="shiny-gold-text inline-block text-xs font-semibold uppercase tracking-[0.24em]">
              {VIP_CONTENT.tag}
            </span>

            <SplitText
              as="h2"
              mode="scroll"
              text={VIP_CONTENT.title}
              highlightLastWords={2}
              highlightClassName="text-gold italic"
              className="mt-3 font-serif text-[1.75rem] leading-tight font-medium tracking-tight text-cream sm:mt-4 sm:text-4xl lg:text-[2.75rem]"
            />

            <BlurText
              as="p"
              mode="scroll"
              text={VIP_CONTENT.description}
              className="mt-3 text-base leading-relaxed text-pretty text-cream/95 sm:mt-4 sm:text-lg"
            />

            <div className="mt-6 flex justify-center sm:mt-8 lg:justify-start">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.listaVip)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-espresso shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream sm:px-8 sm:py-4"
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
