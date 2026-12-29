import type { Metadata } from "next";

export const SITE_URL = "https://arcana-orcin-nine.vercel.app";
export const SITE_NAME = "Arcana";
export const AUTHOR_URL = "https://github.com/vitorbizarra";
export const LINKEDIN_URL = "https://www.linkedin.com/in/vitor-bizarra/";
export const REPO_URL = `${AUTHOR_URL}/arcana`;

type Page = {
  title: string;
  description: string;
  path: string;
  /** Nome do arquivo em public/banners, para rotas sem opengraph-image.jpg. */
  banner?: { file: string; alt: string };
};

/**
 * Metadados de uma página. O banner de compartilhamento vem do arquivo
 * opengraph-image.jpg da pasta da rota ou, nos arcanos, de public/banners.
 */
export function pageMetadata({ title, description, path, banner }: Page): Metadata {
  const images = banner && [
    { url: `/banners/${banner.file}`, width: 1200, height: 630, alt: banner.alt },
  ];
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
      ...(images && { images }),
    },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
}
