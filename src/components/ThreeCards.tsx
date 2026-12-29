"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ARCANA, arcanumPath } from "@/lib/arcana";
import { drawQuery, parseDraw, SPREAD_IDS, type Draw, type SpreadId } from "@/lib/draw";
import { DRAW, type DrawReading } from "@/lib/readings/draw";
import { CardPicker } from "./CardPicker";
import { Hero } from "./Hero";
import { backToForm, Card, enterForm, Spread } from "./Reading";
import styles from "./ThreeCards.module.css";

type Position = { key: keyof DrawReading; label: string };

const SPREADS: Record<SpreadId, { name: string; text: string; positions: Position[] }> = {
  tempo: {
    name: "Passado, presente e futuro",
    text: "Para entender de onde algo vem e para onde vai.",
    positions: [
      { key: "past", label: "Passado" },
      { key: "present", label: "Presente" },
      { key: "future", label: "Futuro" },
    ],
  },
  conselho: {
    name: "Situação, obstáculo e conselho",
    text: "Para uma dúvida ou decisão concreta.",
    positions: [
      { key: "present", label: "Situação" },
      { key: "obstacle", label: "Obstáculo" },
      { key: "advice", label: "Conselho" },
    ],
  },
};

type HeroProps = { title: string; lede: string };

export function ThreeCards(props: HeroProps) {
  const draw = parseDraw(useSearchParams());
  const [chosen, setChosen] = useState<SpreadId>(draw?.spread ?? "tempo");
  const [picking, setPicking] = useState(false);
  const drawn = draw !== null;
  const wasDrawn = useRef(drawn);

  // Vale para o botão de nova tiragem e para o voltar do navegador.
  useLayoutEffect(() => {
    if (wasDrawn.current && !drawn && !picking) enterForm();
    wasDrawn.current = drawn;
  }, [drawn, picking]);

  if (draw) {
    return <Board key={draw.cards.join("-")} draw={draw} onAgain={() => setPicking(false)} />;
  }

  if (picking) {
    const { name, positions } = SPREADS[chosen];
    return (
      <Spread label={name}>
        <div className={styles.board}>
          <h1>{name}</h1>
          <CardPicker
            labels={positions.map(({ label }) => label)}
            onDone={(cards) => {
              window.history.pushState(null, "", drawQuery({ spread: chosen, cards }));
            }}
            onCancel={() => backToForm(() => setPicking(false))}
          />
        </div>
      </Spread>
    );
  }

  return (
    <SpreadForm
      {...props}
      chosen={chosen}
      onChoose={setChosen}
      onSubmit={() => setPicking(true)}
    />
  );
}

type BoardProps = { draw: Draw; onAgain: () => void };

function Board({ draw: { spread, cards }, onAgain }: BoardProps) {
  const { name, positions } = SPREADS[spread];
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
        <button
          type="button"
          onClick={() => {
            onAgain();
            window.history.pushState(null, "", window.location.pathname);
          }}
        >
          Fazer outra tiragem
        </button>
      </div>
    </Spread>
  );
}

type FormProps = HeroProps & {
  chosen?: SpreadId;
  onChoose?: (spread: SpreadId) => void;
  onSubmit?: () => void;
};

/** Sem as funções, serve de versão inicial enquanto o endereço não foi lido. */
export function SpreadForm({ title, lede, chosen = "tempo", onChoose, onSubmit }: FormProps) {
  return (
    <Hero title={title} lede={lede}>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit?.();
        }}
      >
        <fieldset>
          <legend>Pense numa pergunta e escolha a tiragem</legend>
          {SPREAD_IDS.map((id) => (
            <label key={id}>
              <input
                type="radio"
                name="tiragem"
                value={id}
                checked={chosen === id}
                onChange={() => onChoose?.(id)}
              />
              <span>
                <strong>{SPREADS[id].name}</strong>
                {SPREADS[id].text}
              </span>
            </label>
          ))}
        </fieldset>
        <button type="submit">Abrir o baralho</button>
      </form>
    </Hero>
  );
}
