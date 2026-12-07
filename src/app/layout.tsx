import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  title: "Janaina Costa | Estética Facial e Corporal | Natal e São Paulo do Potengi",
  description:
    "Protocolos personalizados de harmonização facial, corporal e cuidados com a pele. Natal (Zona Sul) e São Paulo do Potengi.",
  openGraph: {
    title: "Janaina Costa | Estética Facial e Corporal",
    description:
      "Realce a sua beleza natural com segurança e técnica.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-cream text-espresso selection:bg-gold/25 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
