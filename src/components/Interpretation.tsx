import { AREAS, type Area, type PairReading, type SoloReading } from "@/lib/readings/types";
import styles from "./Calculator.module.css";

/** Texto da carta: abertura, aprofundamento, âmbitos da vida e uma sugestão. */
export function Interpretation({
  opening,
  reading,
}: {
  opening: string;
  reading: SoloReading | PairReading;
}) {
  const texts: Partial<Record<Area, string>> = reading;
  return (
    <>
      <p className={styles.text}>{opening}</p>
      <p className={styles.text}>{reading.more}</p>
      <div className={styles.areas}>
        {(Object.keys(AREAS) as Area[]).map(
          (area) =>
            texts[area] && (
              <section key={area}>
                <h3>{AREAS[area]}</h3>
                <p>{texts[area]}</p>
              </section>
            ),
        )}
      </div>
      <section className={styles.tip}>
        <h3>Sugestão</h3>
        <p>{reading.tip}</p>
      </section>
    </>
  );
}
