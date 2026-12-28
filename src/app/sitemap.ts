import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/arcano-pessoal", "/arcano-anual", "/arcano-do-relacionamento"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
