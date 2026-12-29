import { createStored } from "./stored";

const PAUSED = "parado";
const stored = createStored("arcana:cenario");

export const pauseScene = (paused: boolean) => stored.set(paused ? PAUSED : null);

export function useScenePaused() {
  return stored.use() === PAUSED;
}
