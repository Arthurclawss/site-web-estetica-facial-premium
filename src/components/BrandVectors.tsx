import Image from "next/image";

export function MonogramJC({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <Image
      src="/images/logo-jc.avif"
      alt="Logo Janaina Costa"
      width={72}
      height={72}
      className={`rounded-full object-cover ${className}`}
    />
  );
}

export function HeroBackdropVectors() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_42%,#cba77c_0%,#e2c9ad_24%,transparent_56%),linear-gradient(115deg,#e6d2bd_0%,#f7efe5_22%,#f4eade_54%,#dcc0a0_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_47%,#f8f1e8_0%,#f8f1e8b3_32%,transparent_64%)]" />
      <svg
        viewBox="0 0 560 820"
        fill="none"
        className="ambient-curve absolute -top-12 -left-16 w-[clamp(22rem,33vw,40rem)] [mask-image:linear-gradient(to_right,black_10%,transparent_88%)]"
      >
        <path d="M0 0H530C270 101 83 226 117 449S250 730 0 820Z" fill="#cda77b" opacity=".22" />
        {[0, 17, 27, 62].map((offset) => (
          <path
            key={offset}
            transform={`translate(${offset} 0)`}
            d="M530 0C270 101 83 226 117 449S250 730 0 820"
            stroke="#ab7944"
            strokeWidth={offset === 0 ? 2 : 1}
            opacity={offset === 62 ? 0.25 : 0.55}
          />
        ))}
      </svg>

      {/* Concentric orbital arcs + golden star markers */}
      <svg
        viewBox="0 0 680 680"
        fill="none"
        className="hero-orbital-arc absolute -top-20 right-[-80px] h-[540px] w-[540px] opacity-80 lg:right-[0%] lg:h-[680px] lg:w-[680px]"
      >
        <circle
          cx="340"
          cy="340"
          r="295"
          stroke="#A98B5E"
          strokeWidth="1.35"
          strokeDasharray="5 7"
          strokeOpacity="0.75"
        />
        <circle
          cx="340"
          cy="340"
          r="240"
          stroke="#C6A87C"
          strokeWidth="1.15"
          strokeOpacity="0.65"
        />
        <circle
          cx="340"
          cy="340"
          r="185"
          stroke="#A98B5E"
          strokeWidth="0.85"
          strokeDasharray="3 5"
          strokeOpacity="0.55"
        />
        <circle cx="340" cy="46" r="4" fill="#A98B5E" fillOpacity="0.85" />
        <circle cx="595" cy="338" r="3.5" fill="#A98B5E" fillOpacity="0.8" />
        <circle cx="115" cy="215" r="4.5" fill="#A98B5E" fillOpacity="0.85" />
      </svg>

      {/* Continuous fine-line facial & golden-ratio contour (drawn via GSAP strokeDashoffset) */}
      <svg
        viewBox="0 0 500 620"
        fill="none"
        className="absolute top-6 right-[2%] hidden h-[590px] w-[470px] lg:block"
      >
        <path
          className="hero-draw-path"
          d="M290 48C235 95 215 170 245 225C272 275 262 335 218 372C175 408 182 475 235 522C268 552 315 568 370 558"
          stroke="#A98B5E"
          strokeWidth="1.8"
          strokeOpacity="0.82"
          strokeLinecap="round"
        />
        <path
          className="hero-draw-path"
          d="M355 88C318 145 318 205 348 258C375 305 362 365 318 408"
          stroke="#C6A87C"
          strokeWidth="1.35"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
      </svg>

      {/* Topographic contour waves sweeping the bottom of Hero */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
        className="ambient-curve absolute right-0 bottom-0 left-0 h-48 w-full opacity-65"
      >
        <path
          className="hero-draw-path"
          d="M-60 175C220 95 480 220 790 130C1060 52 1260 155 1500 95"
          stroke="#A98B5E"
          strokeWidth="1.5"
        />
        <path
          className="hero-draw-path"
          d="M-60 205C260 130 510 240 830 165C1100 100 1280 185 1500 135"
          stroke="#C6A87C"
          strokeWidth="1.15"
          strokeOpacity="0.8"
        />
      </svg>
    </div>
  );
}

export function CurvedEditorialBand() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-gold/35 bg-espresso py-4 text-cream">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute bottom-2 left-1/2 aspect-[24/1] w-[125%] -translate-x-1/2 translate-y-1/2 opacity-45 max-lg:[&>path]:[vector-effect:non-scaling-stroke] lg:bottom-1/2 lg:h-full lg:w-full"
      >
        <path
          d="M-40 32C260 8 520 56 820 26C1100 -2 1280 48 1480 24"
          stroke="#C6A87C"
          strokeWidth="1.25"
        />
      </svg>
      <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-[clamp(0.625rem,4vw,1.5rem)] gap-y-1 px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-cream sm:px-5 sm:text-xs sm:tracking-[0.14em] lg:gap-x-6 lg:tracking-[0.18em] xl:gap-x-10 xl:tracking-[0.26em]">
        <span>Estética Facial</span>
        <span aria-hidden="true" className="text-gold">•</span>
        <span className="font-serif text-sm tracking-[0.08em] text-gold italic sm:text-base sm:tracking-[0.14em]">
          Beleza Natural
        </span>
        <span aria-hidden="true" className="hidden text-gold sm:inline">•</span>
        <span className="hidden sm:inline">Avaliação Individual</span>
        <span aria-hidden="true" className="hidden text-gold lg:inline">•</span>
        <span className="hidden lg:inline">Natal &amp; São Paulo do Potengi</span>
      </div>
    </div>
  );
}

export function ContourWaveOverlay({
  opacityClass = "opacity-35",
}: {
  opacityClass?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 320"
      preserveAspectRatio="none"
      fill="none"
      className={`ambient-curve pointer-events-none absolute top-1/2 left-1/2 aspect-[15/4] w-[140%] -translate-1/2 max-lg:[&>path]:[vector-effect:non-scaling-stroke] lg:h-full lg:w-full ${opacityClass}`}
    >
      <path
        d="M-50 220C220 120 440 290 720 175C960 78 1100 180 1260 110"
        stroke="#A98B5E"
        strokeWidth="1.5"
      />
      <path
        d="M-50 265C260 165 480 320 760 215C990 128 1120 210 1260 155"
        stroke="#C6A87C"
        strokeWidth="1.15"
        strokeOpacity="0.8"
      />
      <path
        d="M-50 110C180 40 420 145 690 72C940 8 1110 95 1260 45"
        stroke="#A98B5E"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        strokeDasharray="5 6"
      />
    </svg>
  );
}

export function LightSectionAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="atmosphere-layer pointer-events-none absolute -inset-y-10 inset-x-0">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#E5D4BD]/65 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-gold/25 blur-3xl" />
        <div className="signature-orbit" />
        <ContourWaveOverlay opacityClass="opacity-30" />
      </div>
    </div>
  );
}
