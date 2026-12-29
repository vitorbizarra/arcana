"use client";

import { formatDate, type CivilDate } from "@/lib/calc";
import { dailyArcanum } from "@/lib/daily";
import { DAILY } from "@/lib/readings/daily";
import { CardBack } from "./CardBack";
import { Plate, Stage } from "./Reading";
import { useToday } from "./useToday";
import styles from "./Calculator.module.css";

const TITLE = "Carta do dia";

export function DailyCard() {
  const date = useToday();

  if (!date) {
    return (
      <section className={styles.spread}>
        <div className={styles.stage}>
          <div className={styles.card}>
            <div className={styles.closed}>
              <CardBack id="daily" />
            </div>
          </div>
        </div>
        <article className={styles.plate}>
          <h1>{TITLE}</h1>
          <p>Uma carta dos Arcanos Maiores para cada dia, com uma ideia para pôr em prática.</p>
        </article>
      </section>
    );
  }

  return <Drawn key={formatDate(date)} date={date} />;
}

function Drawn({ date }: { date: CivilDate }) {
  const arcanum = dailyArcanum(date);
  const { text, tip } = DAILY[arcanum];
  const excerpts = [
    { label: "Mensagem", text },
    { label: "Para hoje", text: tip },
  ];
  return (
    <section className={styles.spread}>
      <Stage arcanum={arcanum} />
      <Plate kind="daily" title={`${TITLE}: ${formatDate(date)}`} arcanum={arcanum} excerpts={excerpts}>
        <p className={styles.text}>{text}</p>
        <section className={styles.tip}>
          <h3>Para hoje</h3>
          <p>{tip}</p>
        </section>
      </Plate>
    </section>
  );
}
