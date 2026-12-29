import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

const icon = (size: number, purpose: "any" | "maskable") => ({
  src: `/icons/${size}.png`,
  sizes: `${size}x${size}`,
  type: "image/png",
  purpose,
});

/** Permite instalar o site na tela inicial e abri-lo sem a barra do navegador. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Arcana: cartas do tarot",
    short_name: SITE_NAME,
    description: "Seu arcano pessoal, anual e do relacionamento, a carta do dia e tiragens.",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#8fcde0",
    theme_color: "#f1e8dc",
    icons: [icon(192, "any"), icon(512, "any"), icon(192, "maskable"), icon(512, "maskable")],
    shortcuts: [
      { name: "Carta do dia", url: "/carta-do-dia" },
      { name: "Arcano anual", url: "/arcano-anual" },
      { name: "Tiragem de três cartas", short_name: "Tiragem", url: "/tiragem" },
    ],
  };
}
