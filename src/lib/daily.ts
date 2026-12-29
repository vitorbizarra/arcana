import type { CivilDate } from "./calc.ts";

const CARDS = 22;

/** Embaralha as cartas sempre do mesmo jeito para a mesma semente. */
function shuffled(seed: number) {
  const cards = Array.from({ length: CARDS }, (_, i) => i);
  let state = ((seed + 1) * 48271) % 2147483647;
  for (let i = CARDS - 1; i > 0; i--) {
    state = (state * 16807) % 2147483647;
    const j = state % (i + 1);
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

/**
 * Carta do dia, igual para todo mundo. A cada 22 dias o baralho inteiro passa uma
 * vez, em ordem nova, e a mesma carta nunca sai em dois dias seguidos.
 */
export function dailyArcanum({ day, month, year }: CivilDate) {
  const days = Date.UTC(year, month - 1, day) / 86_400_000;
  const round = Math.floor(days / CARDS);
  const cards = shuffled(round);
  if (cards[0] === shuffled(round - 1)[CARDS - 1]) [cards[0], cards[1]] = [cards[1], cards[0]];
  return cards[days % CARDS];
}
