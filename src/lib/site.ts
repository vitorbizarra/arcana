import type { Metadata } from "next";

export const SITE_URL = "https://arcana-orcin-nine.vercel.app";
export const SITE_NAME = "Arcana";
export const AUTHOR_URL = "https://github.com/vitorbizarra";
export const LINKEDIN_URL = "https://www.linkedin.com/in/vitor-bizarra/";
export const REPO_URL = `${AUTHOR_URL}/arcana`;

type Page = { title: string; description: string; path: string };

/**
 * Metadados de uma página. O banner de compartilhamento vem do arquivo
 * opengraph-image.jpg que fica na pasta de cada rota.
 */
export function pageMetadata({ title, description, path }: Page): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
