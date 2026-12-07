"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { MessageCircle } from "lucide-react";
import {
  LUXURY_EASE,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/site-content";

export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const visibilityProgress = useTransform(scrollY, [420, 560], [0, 1]);
  const [isVisible, setIsVisible] = useState(false);

  useMotionValueEvent(visibilityProgress, "change", (latest) => {
    setIsVisible(latest > 0.25);
  });

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.avaliacao)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar avaliação pelo WhatsApp"
          initial={{ opacity: 0, y: 18, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.92 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-espresso px-3.5 py-2.5 text-xs font-medium tracking-wide text-cream shadow-[0_14px_34px_-10px_rgba(44,38,35,0.45)] transition-colors duration-300 hover:bg-espresso/90 sm:right-7 sm:bottom-7 sm:gap-2.5 sm:px-5 sm:py-3.5 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 text-gold sm:h-5 sm:w-5" />
          <span className="sm:hidden">Agendar</span>
          <span className="hidden sm:inline">Agendar WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
