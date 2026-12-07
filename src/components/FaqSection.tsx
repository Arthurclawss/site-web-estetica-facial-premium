"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { LightSectionAtmosphere } from "@/components/BrandVectors";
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
      className="section-blend relative overflow-hidden bg-cream py-12 sm:py-16 lg:py-24"
    >
      <LightSectionAtmosphere />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-7 px-5 sm:px-8 lg:grid-cols-[1fr_1.65fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <SplitText as="span" className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark" text={FAQ_CONTENT.tag} />
          <SplitText
            as="h2"
            mode="scroll"
            text={FAQ_CONTENT.title}
            highlightLastWords={1}
            className="mt-2.5 font-serif text-[1.75rem] leading-tight font-medium tracking-tight text-espresso sm:mt-3 sm:text-4xl lg:text-[2.75rem]"
          />
        </div>

        <div className="space-y-3">
          {FAQ_CONTENT.items.map((item) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                layout
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
                className="overflow-hidden rounded-2xl border border-gold/40 bg-[#fffaf3]/90 transition-colors duration-300 hover:border-gold/60"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 sm:gap-4 sm:px-7 sm:py-6"
                >
                  <SplitText
                    as="span"
                    text={item.question}
                    className="font-serif text-xl font-semibold text-espresso sm:text-2xl"
                  />
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-cream text-espresso sm:h-8 sm:w-8"
                  >
                    <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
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
                      <p className="border-t border-espresso/10 px-4 pt-3 pb-4 text-[17px] leading-relaxed font-medium text-espresso sm:px-7 sm:pt-4 sm:pb-6 sm:text-lg">
                        {item.answer}
                      </p>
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
