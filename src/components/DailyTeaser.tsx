"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ARCANA, cardImage } from "@/lib/arcana";
import { dailyArcanum } from "@/lib/daily";
import { DAILY } from "@/lib/readings/daily";
import { turnDailyCard, useDailyCardTurned } from "@/lib/turned";
import { CardBack } from "./CardBack";
import { Card } from "./Reading";
import { useToday } from "./useToday";
import styles from "@/app/home.module.css";

/** Carta de hoje na página inicial. Chega de costas e vira com um toque. */
export function DailyTeaser() {
  const date = useToday();
  const turned = useDailyCardTurned(date);
  /** Virada agora, e não numa visita anterior: só então a carta se anima. */
  const [justTurned, setJustTurned] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);

  // O botão some ao virar a carta; o foco segue para o link que fica no lugar.
  useEffect(() => {
    if (turned && justTurned) link.current?.focus({ preventScroll: true });
  }, [turned, justTurned]);

  if (!date || !turned) {
    const turn = () => {
      if (!date) return;
      setJustTurned(true);
      turnDailyCard(date);
    };
    return (
      <div className={styles.panel}>
        {/* A carta também responde ao toque; pelo teclado, o caminho é o botão. */}
        <div className={`${styles.single} ${styles.unturned}`} onClick={turn}>
          <CardBack id="teaser" />
        </div>
        <div className={styles.text}>
          <h2>Carta do dia</h2>
          <h3>O que hoje reserva?</h3>
          <p>Respire fundo e vire a sua carta.</p>
        </div>
        <button type="button" className={styles.go} onClick={turn}>
          Virar a carta
        </button>
      </div>
    );
  }

  const arcanum = dailyArcanum(date);
  return (
    <div className={styles.panel} data-just-turned={justTurned || undefined}>
      {justTurned ? (
        <div className={styles.turning}>
          <Card arcanum={arcanum} burst />
        </div>
      ) : (
        <div className={styles.single}>
          <Image src={cardImage(arcanum)} alt="" fill sizes="10rem" />
        </div>
      )}
      <div className={styles.text}>
        <h2>Carta do dia</h2>
        <h3>{ARCANA[arcanum].name}</h3>
        <p>{DAILY[arcanum].text}</p>
      </div>
      <Link ref={link} href="/carta-do-dia" className={styles.go}>
        Ver a carta de hoje
      </Link>
    </div>
  );
}
