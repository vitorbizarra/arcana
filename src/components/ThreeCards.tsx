"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ARCANA, arcanumPath } from "@/lib/arcana";
import { DRAW, type DrawReading } from "@/lib/readings/draw";
import { Hero } from "./Hero";
import { backToForm, Card, Spread } from "./Reading";
import styles from "./ThreeCards.module.css";

type Position = { key: keyof DrawReading; label: string };

const SPREADS: { name: string; text: string; positions: Position[] }[] = [
  {
    name: "Passado, presente e futuro",
    text: "Para entender de onde algo vem e para onde vai.",
    positions: [
      { key: "past", label: "Passado" },
      { key: "present", label: "Presente" },
      { key: "future", label: "Futuro" },
    ],
  },
  {
    name: "Situação, obstáculo e conselho",
    text: "Para uma dúvida ou decisão concreta.",
    positions: [
      { key: "present", label: "Situação" },
      { key: "obstacle", label: "Obstáculo" },
      { key: "advice", label: "Conselho" },
    ],
  },
];

/** Três cartas diferentes, ao acaso. */
function draw() {
  const deck = ARCANA.map((_, index) => index);
  return Array.from({ length: 3 }, () => {
    const [card] = deck.splice(Math.floor(Math.random() * deck.length), 1);
    return card;
  });
}

export function ThreeCards({ title, lede }: { title: string; lede: string }) {
  const [chosen, setChosen] = useState(0);
  const [cards, setCards] = useState<number[] | null>(null);
  const { name, positions } = SPREADS[chosen];

  if (cards) {
    return (
      <Spread label={name}>
        <div className={styles.board}>
          <h1>{name}</h1>
          <ol className={styles.cards}>
            {cards.map((arcanum, i) => {
              const { key, label } = positions[i];
              const card = ARCANA[arcanum];
              return (
                <li key={arcanum} style={{ "--turn": `${0.4 + i * 0.7}s` } as CSSProperties}>
                  <h2>{label}</h2>
                  <div className={styles.slot}>
                    <Card arcanum={arcanum} />
                  </div>
                  <div className={styles.text}>
                    <h3>
                      <Link href={arcanumPath(arcanum)}>
                        {card.name} ({card.numeral})
                      </Link>
                    </h3>
                    <p>{DRAW[arcanum][key]}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className={styles.close}>
            Leia as três cartas como uma frase só. O que elas contam juntas?
          </p>
          <button type="button" onClick={() => backToForm(() => setCards(null))}>
            Fazer outra tiragem
          </button>
        </div>
      </Spread>
    );
  }

  return (
    <Hero title={title} lede={lede}>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          setCards(draw());
        }}
      >
        <fieldset>
          <legend>Pense numa pergunta e escolha a tiragem</legend>
          {SPREADS.map((spread, i) => (
            <label key={spread.name}>
              <input
                type="radio"
                name="tiragem"
                checked={chosen === i}
                onChange={() => setChosen(i)}
              />
              <span>
                <strong>{spread.name}</strong>
                {spread.text}
              </span>
            </label>
          ))}
        </fieldset>
        <button type="submit">Tirar as cartas</button>
      </form>
    </Hero>
  );
}
