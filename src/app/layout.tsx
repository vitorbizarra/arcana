import type { Metadata, Viewport } from "next";
import { Federo, Goudy_Bookletter_1911 } from "next/font/google";
import { SceneHour } from "@/components/SceneHour";
import { SceneLife } from "@/components/SceneLife";
import { HOUR_SCRIPT } from "@/lib/hour";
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
      // O script abaixo escreve a hora no <html> antes de o React chegar.
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: HOUR_SCRIPT }} />
        <SceneHour />
        <SceneLife />
        {children}
      </body>
    </html>
  );
}
