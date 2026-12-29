const CARDS = 22;

/** Posições de cada tiragem, na ordem das cartas. As chaves vão para o endereço. */
export const SPREAD_IDS = ["tempo", "conselho"] as const;

export type SpreadId = (typeof SPREAD_IDS)[number];

export type Draw = { spread: SpreadId; cards: number[] };

/** O baralho inteiro embaralhado, ao acaso. */
export function shuffledDeck(): number[] {
  const deck = Array.from({ length: CARDS }, (_, index) => index);
  for (let i = CARDS - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

/** A tiragem fica no endereço: assim ela sobrevive a recarregar, voltar e salvar nos favoritos. */
export const drawQuery = ({ spread, cards }: Draw) =>
  `?tiragem=${spread}&cartas=${cards.join("-")}`;

/** Lê a tiragem do endereço. Qualquer coisa fora do formato vale como nenhuma tiragem. */
export function parseDraw(params: { get(name: string): string | null }): Draw | null {
  const spread = SPREAD_IDS.find((id) => id === params.get("tiragem"));
  const text = params.get("cartas") ?? "";
  if (!spread || !/^\d{1,2}-\d{1,2}-\d{1,2}$/.test(text)) return null;
  const cards = text.split("-").map(Number);
  if (new Set(cards).size !== 3 || cards.some((card) => card >= CARDS)) return null;
  return { spread, cards };
}
