"use client";

import { useSyncExternalStore } from "react";
import { formatDate, type CivilDate } from "@/lib/calc";
import { dailyArcanum } from "@/lib/daily";
import { DAILY } from "@/lib/readings/daily";
import { today } from "./BirthDateFields";
import { CardBack } from "./CardBack";
import { Plate, Stage } from "./Reading";
import styles from "./Calculator.module.css";

/** Quem deixa a página aberta vê a carta nova ao voltar para ela no dia seguinte. */
function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

const readToday = () => {
  const { day, month, year } = today();
  return `${day}/${month}/${year}`;
};

const TITLE = "Carta do dia";

export function DailyCard() {
  // A data vem do aparelho: no servidor ainda não se sabe em que dia a pessoa está.
  const date = useSyncExternalStore(subscribe, readToday, () => null);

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

  const [day, month, year] = date.split("/").map(Number);
  return <Drawn key={date} date={{ day, month, year }} />;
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
