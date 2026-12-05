"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { LightSectionAtmosphere } from "@/components/BrandVectors";
import { BlurText } from "@/components/BlurText";
import { SplitText } from "@/components/SplitText";
import { FAQ_CONTENT, LUXURY_EASE } from "@/data/site-content";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT.items[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="section-blend relative overflow-hidden [--section-from:var(--color-sand)] bg-cream py-20 sm:py-24 lg:flex lg:min-h-[calc(100vh-65px)] lg:flex-col lg:justify-center"
    >
      <LightSectionAtmosphere />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <SplitText as="span" className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark" text={FAQ_CONTENT.tag} />
          <SplitText
            as="h2"
            mode="scroll"
            text={FAQ_CONTENT.title}
            highlightLastWords={1}
            className="mt-3 font-serif text-3xl leading-tight font-medium tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]"
          />
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQ_CONTENT.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <motion.div
                key={item.id}
                layout
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
                className="overflow-hidden rounded-2xl border border-espresso/10 bg-sand/65 transition-colors duration-300 hover:border-gold/60"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none sm:px-7 sm:py-6"
                >
                  <span className="flex items-baseline gap-3.5 font-serif text-xl font-medium text-espresso sm:text-2xl">
                    <span className="text-sm font-sans font-semibold tracking-wider text-gold-dark">
                      {indexLabel}
                    </span>
                    <SplitText as="span" text={item.question} />
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-cream text-espresso"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <BlurText className="border-t border-espresso/10 px-6 pt-4 pb-6 text-sm leading-relaxed text-espresso/80 sm:px-7 sm:text-base" text={item.answer} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
