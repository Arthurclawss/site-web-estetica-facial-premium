"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { MonogramJC } from "@/components/BrandVectors";
import {
  LUXURY_EASE,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/site-content";

const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#procedimentos", label: "Procedimentos" },
  { href: "#locais", label: "Unidades" },
  { href: "#duvidas", label: "Dúvidas" },
];

export function Navbar() {
  const [activeHref, setActiveHref] = useState<string>("#sobre");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const currentPill = hoveredHref ?? activeHref;

  return (
    <header className="sticky top-0 z-40 border-b border-espresso/10 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 leading-none focus:outline-none"
        >
          <MonogramJC className="h-9 w-9 text-espresso transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-tight text-espresso sm:text-2xl">
              Janaina Costa
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-dark">
              Estética Facial &amp; Corporal
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegação principal"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden items-center gap-1 rounded-full border border-espresso/10 bg-sand/75 p-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPill === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                onMouseEnter={() => setHoveredHref(link.href)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-espresso"
                    : "text-espresso/70 hover:text-espresso"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-pill-indicator"
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full border border-gold/40 bg-cream shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.avaliacao)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-espresso px-4 py-2 text-xs font-medium tracking-wide text-cream transition-all duration-300 hover:border-gold hover:bg-espresso/90 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <span>Agendar</span>
          <MessageCircle className="h-3.5 w-3.5 text-gold" />
        </a>
      </div>
    </header>
  );
}
