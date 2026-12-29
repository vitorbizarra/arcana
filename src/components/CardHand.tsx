"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { ARCANA, arcanumPath, cardImage } from "@/lib/arcana";
import { Arrow } from "./Arrow";
import { HAND_START, useHand } from "./useHand";
import styles from "./CardHand.module.css";

/** As 22 cartas abertas em leque, como numa mão de baralho, em um carrossel sem fim. */
export function CardHand() {
  /** Carta em que o leque parou, para o leitor de tela. Vazio até a pessoa mexer nele. */
  const [settled, setSettled] = useState("");
  const { current, turn, offsetFrom, endedDrag, onKeyDown, listProps } = useHand((index) =>
    setSettled(ARCANA[index].name),
  );
  const card = ARCANA[current];

  function pick(event: MouseEvent, index: number) {
    const offset = offsetFrom(index);
    if (endedDrag()) event.preventDefault();
    else if (offset !== 0) {
      event.preventDefault();
      turn(offset);
    }
  }

  return (
    <div
      className={styles.hand}
      role="group"
      aria-roledescription="carrossel"
      aria-label="As 22 cartas"
      onKeyDown={onKeyDown}
    >
      <ul className={styles.cards} {...listProps}>
        {ARCANA.map(({ name }, index) => (
          <li key={name} style={HAND_START[index]}>
            {/* Pelo teclado, o caminho são as setas e o botão da carta central. */}
            <Link
              href={arcanumPath(index)}
              aria-label={name}
              tabIndex={-1}
              draggable={false}
              onClick={(event) => pick(event, index)}
            >
              <Image
                src={cardImage(index)}
                alt=""
                width={960}
                height={1655}
                draggable={false}
                sizes="(min-width: 960px) 11rem, 9rem"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className={styles.caption}>
        <p className="visually-hidden" role="status">
          {settled}
        </p>
        <div>
          <p className={styles.numeral}>{card.numeral}</p>
          <h3>{card.name}</h3>
          <p className={styles.keywords}>{card.keywords}</p>
        </div>
        <div className={styles.controls}>
          <button type="button" aria-label="Carta anterior" onClick={() => turn(-1)}>
            <Arrow side="left" />
          </button>
          <Link href={arcanumPath(current)}>Ler a carta</Link>
          <button type="button" aria-label="Próxima carta" onClick={() => turn(1)}>
            <Arrow side="right" />
          </button>
        </div>
      </div>
    </div>
  );
}
