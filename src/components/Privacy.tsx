"use client";

import Script from "next/script";
import { createPortal } from "react-dom";
import { useState, useSyncExternalStore } from "react";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/data/site-content";

const measurementId = process.env.NEXT_PUBLIC_GA_ID;
const analyticsEnabled = /^G-[A-Z0-9]+$/.test(measurementId ?? "");
const preferenceKey = "jc-analytics";

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  return () => window.removeEventListener("storage", update);
}

function readPreference() {
  try {
    return localStorage.getItem(preferenceKey);
  } catch {
    return null;
  }
}

export function Privacy() {
  const stored = useSyncExternalStore(subscribe, readPreference, () => undefined);
  const [sessionChoice, setSessionChoice] = useState<string>();
  const choice = sessionChoice ?? stored;

  function choose(value: "yes" | "no") {
    try {
      localStorage.setItem(preferenceKey, value);
    } catch {
      // The visitor may have disabled browser storage.
    }
    setSessionChoice(value);
    if (choice === "yes" && value === "no") window.location.reload();
  }

  const controls = (
    <div className="mt-3 flex flex-wrap gap-3">
      <button type="button" className="min-h-11 rounded-full border px-5" onClick={() => choose("no")}>Recusar</button>
      <button type="button" className="min-h-11 rounded-full border px-5" onClick={() => choose("yes")}>Aceitar</button>
    </div>
  );

  return (
    <div className="relative z-10 mx-auto mt-6 max-w-6xl px-5 sm:px-8">
      <details id="privacidade" className="max-w-3xl text-base leading-relaxed">
        <summary className="cursor-pointer py-3 font-medium">Privacidade e cookies</summary>
        <div className="space-y-3">
          <p>Ao visitar este site, a hospedagem pode processar dados técnicos, como endereço IP, horário e navegador, para entregar as páginas e proteger o serviço.</p>
          <p>Ao abrir WhatsApp, Instagram ou Google Maps, você acessa serviços com políticas próprias. Se enviar uma mensagem pelo WhatsApp, a equipe de Janaina Costa recebe seu número e o conteúdo enviado para responder à sua solicitação, organizar o agendamento ou atender ao seu pedido de participação na Lista VIP.</p>
          <p>Para consultar, corrigir ou solicitar a exclusão dos seus dados, ou sair da Lista VIP, fale com a equipe pelo <a className="underline" href={`https://wa.me/${WHATSAPP_NUMBER}`}>WhatsApp {WHATSAPP_DISPLAY}</a>.</p>
          {analyticsEnabled && (
            <div>
              <p>Com sua autorização, o Google Analytics usa cookies para medir visitas e interações com o site. Sua escolha fica salva neste navegador e pode ser alterada aqui.</p>
              <p>Estatísticas {choice === "yes" ? "ativadas" : "desativadas"}.</p>
              {controls}
            </div>
          )}
        </div>
      </details>
      {analyticsEnabled && choice === null && createPortal(
        <aside aria-label="Preferências de cookies" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-h-[85dvh] max-w-lg overflow-y-auto rounded-2xl border border-gold bg-espresso p-5 text-sm text-cream shadow-xl">
          Podemos usar cookies do Google Analytics para medir visitas e interações? Você pode alterar sua escolha em Privacidade e cookies no rodapé.
          {controls}
        </aside>,
        document.body
      )}
      {analyticsEnabled && choice === "yes" && (
        <>
          <Script id="analytics-config">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${measurementId}');
          `}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} />
        </>
      )}
    </div>
  );
}
