"use client";

import { useEffect } from "react";

export type ImageSource = { src: string; srcSet?: string; sizes?: string };

/**
 * Baixa os cenários das outras páginas depois que esta terminou de carregar,
 * para a transição não crescer sobre uma arte ainda borrada.
 */
export function WarmScenes({ sources }: { sources: ImageSource[] }) {
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;

    function warm() {
      for (const { src, srcSet, sizes } of sources) {
        const image = new Image();
        image.fetchPriority = "low";
        if (sizes) image.sizes = sizes;
        if (srcSet) image.srcset = srcSet;
        image.src = src;
      }
    }

    if (document.readyState === "complete") {
      warm();
      return;
    }
    window.addEventListener("load", warm, { once: true });
    return () => window.removeEventListener("load", warm);
  }, [sources]);

  return null;
}
