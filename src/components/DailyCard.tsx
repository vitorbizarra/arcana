"use client";

import { formatDate, type CivilDate } from "@/lib/calc";
import { dailyArcanum } from "@/lib/daily";
import { DAILY } from "@/lib/readings/daily";
import { turnDailyCard, useDailyCardTurned } from "@/lib/turned";
import { CardBack } from "./CardBack";
import { Plate, Spread, Stage } from "./Reading";
import { useToday } from "./useToday";
import styles from "./Calculator.module.css";

const TITLE = "Carta do dia";

export function DailyCard() {
  const date = useToday();
  const turned = useDailyCardTurned(date);

  if (!date || !turned) {
    const turn = () => date && turnDailyCard(date);
    return (
      <section className={styles.spread}>
        <div className={styles.stage}>
          {/* A carta também responde ao toque; pelo teclado, o caminho é o botão. */}
          <div className={`${styles.card} ${styles.unturned}`} onClick={turn}>
            <div className={styles.closed}>
              <CardBack id="daily" />
            </div>
          </div>
        </div>
        <article className={styles.plate}>
          <h1>{TITLE}</h1>
          <h2>O que hoje reserva?</h2>
          <p className={styles.text}>
            Uma carta dos Arcanos Maiores para cada dia, com uma ideia para pôr em prática. Respire
            fundo e vire a de hoje.
          </p>
          <div className={styles.actions}>
            <button type="button" className={`${styles.action} ${styles.primary}`} onClick={turn}>
              Virar a carta
            </button>
          </div>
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
    <Spread label={TITLE}>
      <Stage arcanum={arcanum} />
      <Plate kind="daily" title={`${TITLE}: ${formatDate(date)}`} arcanum={arcanum} excerpts={excerpts}>
        <p className={styles.text}>{text}</p>
        <section className={styles.tip}>
          <h3>Para hoje</h3>
          <p>{tip}</p>
        </section>
      </Plate>
    </Spread>
  );
}
