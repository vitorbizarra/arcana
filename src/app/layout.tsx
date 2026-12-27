import type { Metadata } from "next";
import { Federo, Goudy_Bookletter_1911 } from "next/font/google";
import "./globals.css";

const display = Federo({ variable: "--font-display", subsets: ["latin"], weight: "400" });
const body = Goudy_Bookletter_1911({ variable: "--font-body", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: {
    default: "Arcana: calcule seu arcano pessoal e anual",
    template: "%s | Arcana",
  },
  description:
    "Descubra seu arcano pessoal e seu arcano anual no tarot Rider-Waite, com a data em que a leitura do ano começa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${body.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
