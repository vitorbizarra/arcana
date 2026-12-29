import type { Metadata, Viewport } from "next";
import { Federo, Goudy_Bookletter_1911 } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Federo({ variable: "--font-display", subsets: ["latin"], weight: "400" });
const body = Goudy_Bookletter_1911({ variable: "--font-body", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  appleWebApp: { title: SITE_NAME },
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
};

export const viewport: Viewport = {
  themeColor: "#f1e8dc",
  // O cenário ocupa também a área da barra de gestos do celular.
  viewportFit: "cover",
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
