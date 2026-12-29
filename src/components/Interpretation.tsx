import { AREAS, type Area, type PairReading, type SoloReading } from "@/lib/readings/types";
import styles from "./Calculator.module.css";

type Props = {
  opening: string;
  reading: SoloReading | PairReading;
  /** No resultado, a sugestão vem antes e cada âmbito abre com um toque. */
  collapsible?: boolean;
};

/** Texto da carta: abertura, aprofundamento, âmbitos da vida e uma sugestão. */
export function Interpretation({ opening, reading, collapsible }: Props) {
  const texts: Partial<Record<Area, string>> = reading;
  const areas = (Object.keys(AREAS) as Area[]).flatMap((area) => {
    const text = texts[area];
    return text ? [{ label: AREAS[area], text }] : [];
  });
  const tip = (
    <section className={styles.tip}>
      <h3>Sugestão</h3>
      <p>{reading.tip}</p>
    </section>
  );

  return (
    <>
      <p className={styles.text}>{opening}</p>
      <p className={styles.text}>{reading.more}</p>
      {collapsible ? (
        <>
          {tip}
          <div className={styles.accordion}>
            {areas.map(({ label, text }, i) => (
              <details key={label} open={i === 0}>
                <summary>
                  {label}
                  <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
                    <path d="M2 6l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className={styles.areas}>
            {areas.map(({ label, text }) => (
              <section key={label}>
                <h3>{label}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>
          {tip}
        </>
      )}
    </>
  );
}
