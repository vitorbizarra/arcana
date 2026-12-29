import type { CivilDate } from "./calc";
import { createStored } from "./stored";

const stored = createStored("arcana:carta-virada");

const keyOf = ({ day, month, year }: CivilDate) => `${year}-${month}-${day}`;

/** A carta do dia fica virada até a meia-noite. No dia seguinte, volta a ficar de costas. */
export const turnDailyCard = (date: CivilDate) => stored.set(keyOf(date));

export function useDailyCardTurned(date: CivilDate | null) {
  const turned = stored.use();
  return date !== null && turned === keyOf(date);
}
