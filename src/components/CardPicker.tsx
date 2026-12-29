"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { shuffledDeck } from "@/lib/draw";
import { reducedMotion } from "@/lib/motion";
import { Arrow } from "./Arrow";
import { CardBack } from "./CardBack";
import { HAND_START, useHand } from "./useHand";
import hand from "./CardHand.module.css";
import styles from "./CardPicker.module.css";

type Props = {
  /** Nome de cada posição, na ordem em que as cartas são escolhidas. */
  labels: string[];
  onDone: (cards: number[]) => void;
  onCancel: () => void;
};

/** O baralho de costas, em leque: a pessoa escolhe as cartas e elas voam para os lugares. */
export function CardPicker({ labels, onDone, onCancel }: Props) {
  const id = useId();
  // A ordem já está decidida quando o leque abre: cada carta de costas é uma de verdade.
  const [deck] = useState(shuffledDeck);
  const [picked, setPicked] = useState<number[]>([]);
  const { current, turn, endedDrag, onKeyDown, listProps } = useHand();
  const { ref: list } = listProps;
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  /** Onde a última carta estava no leque, para sair voando de lá. */
  const origin = useRef<{ box: DOMRect; angle: number } | null>(null);
  const complete = picked.length === labels.length;

  function pick(index: number) {
    if (complete || picked.includes(index)) return;
    const card = list.current?.children[index] as HTMLElement | undefined;
    if (card) {
      const offset = Number(card.style.getPropertyValue("--offset"));
      origin.current = { box: card.getBoundingClientRect(), angle: offset * 7 };
    }
    const next = [...picked, index];
    setPicked(next);
    // O lugar que ficou vazio no centro dá a vez à próxima carta livre.
    if (index === current && next.length < labels.length) {
      let step = 1;
      while (next.includes((index + step) % deck.length)) step++;
      turn(step);
    }
  }

  useLayoutEffect(() => {
    const slot = slots.current[picked.length - 1];
    const from = origin.current;
    origin.current = null;
    if (!slot || !from || reducedMotion()) return;
    const to = slot.getBoundingClientRect();
    const x = from.box.left + from.box.width / 2 - (to.left + to.width / 2);
    const y = from.box.top + from.box.height / 2 - (to.top + to.height / 2);
    // A caixa de uma carta inclinada é maior que ela; a do leque tem largura conhecida.
    const width = list.current?.children[0].clientWidth ?? to.width;
    slot.animate(
      [
        { transform: `translate(${x}px, ${y}px) rotate(${from.angle}deg) scale(${width / to.width})` },
        { transform: "none" },
      ],
      { duration: 600, easing: "cubic-bezier(0.3, 0, 0.15, 1)" },
    );
  }, [picked, list]);

  // A leitura só abre depois que a última carta pousa.
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    if (!complete) return;
    const wait = setTimeout(
      () => done.current(picked.map((index) => deck[index])),
      reducedMotion() ? 0 : 850,
    );
    return () => clearTimeout(wait);
  }, [complete, picked, deck]);

  function pickForMe() {
    const free = deck.map((_, index) => index).filter((index) => !picked.includes(index));
    const next = free.sort(() => Math.random() - 0.5).slice(0, labels.length - picked.length);
    setPicked([...picked, ...next]);
  }

  return (
    <div className={styles.picker}>
      <p className={styles.ask} role="status">
        {complete ? "Suas cartas estão na mesa." : `Escolha a carta: ${labels[picked.length]}`}
      </p>
      <ol className={styles.slots}>
        {labels.map((label, i) => (
          <li key={label} data-next={i === picked.length || undefined}>
            <div className={styles.slot}>
              {i < picked.length && (
                <div
                  ref={(element) => {
                    slots.current[i] = element;
                  }}
                  className={styles.placed}
                >
                  <CardBack id={`${id}-slot-${i}`} />
                </div>
              )}
            </div>
            {label}
          </li>
        ))}
      </ol>

      <div
        className={`${hand.hand} ${styles.hand}`}
        role="group"
        aria-roledescription="carrossel"
        aria-label="Baralho de costas"
        onKeyDown={onKeyDown}
      >
        <ul className={hand.cards} {...listProps}>
          {HAND_START.map((style, index) => (
            <li key={index} style={style} data-picked={picked.includes(index) || undefined}>
              {/* Pelo teclado, o caminho são as setas e o botão de escolher. */}
              <button
                type="button"
                className={styles.card}
                aria-label={`Carta ${index + 1} de 22`}
                tabIndex={-1}
                onClick={() => {
                  if (!endedDrag()) pick(index);
                }}
              >
                <CardBack id={`${id}-${index}`} />
              </button>
            </li>
          ))}
        </ul>
        <div className={hand.caption}>
          <div className={hand.controls}>
            <button type="button" aria-label="Carta anterior" onClick={() => turn(-1)}>
              <Arrow side="left" />
            </button>
            <button
              type="button"
              className={styles.choose}
              disabled={complete || picked.includes(current)}
              onClick={() => pick(current)}
            >
              Escolher esta
            </button>
            <button type="button" aria-label="Próxima carta" onClick={() => turn(1)}>
              <Arrow side="right" />
            </button>
          </div>
        </div>
      </div>

      <p className={styles.others}>
        <button type="button" disabled={complete} onClick={pickForMe}>
          Escolher por mim
        </button>
        <button type="button" disabled={complete} onClick={onCancel}>
          Trocar a tiragem
        </button>
      </p>
    </div>
  );
}
