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
      {/* Warm radial atmosphere */}
      <div className="absolute -top-28 right-[-6%] h-[540px] w-[540px] rounded-full bg-sand/95 blur-3xl" />
      <div className="absolute top-1/3 left-[-8%] h-[400px] w-[400px] rounded-full bg-gold/20 blur-3xl" />

      {/* Architectural hairline grid with radial mask */}
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-[0.34] [mask-image:radial-gradient(ellipse_at_65%_45%,black_28%,transparent_76%)]"
      >
        <defs>
          <pattern
            id="heroEditorialGrid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="#A98B5E"
              strokeWidth="0.75"
              strokeOpacity="0.55"
            />
          </pattern>
        </defs>
        <rect width="1200" height="800" fill="url(#heroEditorialGrid)" />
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
        className="hero-wave-layer absolute right-0 bottom-0 left-0 h-48 w-full opacity-65"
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
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <path
          d="M-40 32C260 8 520 56 820 26C1100 -2 1280 48 1480 24"
          stroke="#C6A87C"
          strokeWidth="1.25"
        />
      </svg>
      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-center gap-6 px-5 text-[11px] font-medium uppercase tracking-[0.26em] text-cream/90 sm:gap-10 sm:text-xs">
        <span>Estética Facial</span>
        <span className="text-gold/75">•</span>
        <span className="font-serif text-sm tracking-[0.18em] text-gold italic sm:text-base">
          Beleza Natural
        </span>
        <span className="text-gold/75">•</span>
        <span className="hidden sm:inline">Alta Performance</span>
        <span className="hidden text-gold/75 sm:inline">•</span>
        <span className="hidden md:inline">Natal &amp; São Paulo do Potengi</span>
      </div>
    </div>
  );
}

export function BotanicalCornerVectors() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="absolute -top-6 -left-6 h-48 w-48 text-gold/45 sm:h-60 sm:w-60"
      >
        <path
          d="M20 200C45 130 95 75 180 40"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M62 135C52 102 68 75 95 65C92 98 78 122 62 135Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M108 88C105 58 125 36 152 32C146 60 128 80 108 88Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>

      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="absolute -right-6 -bottom-6 h-48 w-48 rotate-180 text-gold/45 sm:h-60 sm:w-60"
      >
        <path
          d="M20 200C45 130 95 75 180 40"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M62 135C52 102 68 75 95 65C92 98 78 122 62 135Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M108 88C105 58 125 36 152 32C146 60 128 80 108 88Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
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
      className={`pointer-events-none absolute inset-0 h-full w-full ${opacityClass}`}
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
        <ContourWaveOverlay opacityClass="opacity-65" />
      </div>
    </div>
  );
}
