import { AREAS, type Area, type PairReading, type SoloReading } from "./types";

/** Trecho da leitura que pode ir na imagem de compartilhamento. */
export type Excerpt = { label: string; text: string };

export function excerptsOf(reading: SoloReading | PairReading): Excerpt[] {
  const texts: Partial<Record<Area, string>> = reading;
  const areas = (Object.keys(AREAS) as Area[]).flatMap((area) => {
    const text = texts[area];
    return text ? [{ label: AREAS[area], text }] : [];
  });
  return [{ label: "Sugestão", text: reading.tip }, ...areas];
}
