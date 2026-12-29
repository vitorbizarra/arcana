import type { MetadataRoute } from "next";
import { ARCANA, arcanumPath } from "@/lib/arcana";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/arcano-pessoal",
    "/arcano-anual",
    "/arcano-do-relacionamento",
    "/cor-da-virada",
    "/carta-do-dia",
    "/tiragem",
    "/arcanos",
    ...ARCANA.map((_, index) => arcanumPath(index)),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
