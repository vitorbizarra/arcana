/** Começo do conteúdo, depois do menu. */
export const CONTENT_ID = "conteudo";

/**
 * O Next mantém no documento, escondidas, as páginas já visitadas. O mesmo id pode
 * aparecer nelas, então vale só o elemento que está à mostra.
 */
export function visibleById(id: string): HTMLElement | null {
  const all = document.querySelectorAll<HTMLElement>(`[id="${id}"]`);
  return Array.from(all).find((element) => element.getClientRects().length > 0) ?? null;
}
