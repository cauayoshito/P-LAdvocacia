import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css" assert { type: "css" };

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "P&L Advocacia e Consultoria Jurídica",
  description:
    "Advocacia e consultoria jurídica com seriedade, clareza e responsabilidade. Atendimento personalizado em Itabuna - Bahia.",
  keywords: [
    "advocacia",
    "consultoria jurídica",
    "Itabuna",
    "Bahia",
    "Direito de Família",
    "Direito Civil",
    "P&L Advocacia",
    "Dra. Paula Botelho",
  ],
  openGraph: {
    title: "P&L Advocacia e Consultoria Jurídica",
    description:
      "Advocacia e consultoria jurídica com seriedade, clareza e responsabilidade.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans bg-ink-950 text-ivory-100 antialiased">
        {children}
      </body>
    </html>
  );
}
