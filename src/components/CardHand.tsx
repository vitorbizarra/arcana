"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { ARCANA, arcanumPath, cardImage } from "@/lib/arcana";
import { reducedMotion } from "@/lib/motion";
import styles from "./CardHand.module.css";

const COUNT = ARCANA.length;
/** Cartas visíveis de cada lado da central. */
const SIDE = 5;
/** Distância arrastada, em larguras de carta, que equivale a passar uma carta. */
const PITCH = 0.55;

const wrap = (n: number) => ((n % COUNT) + COUNT) % COUNT;

/** Distância da carta até o centro pelo lado mais curto: é o que torna o leque infinito. */
const offsetOf = (index: number, position: number) =>
  wrap(index - position + COUNT / 2) - COUNT / 2;

function place(offset: number) {
  const distance = Math.abs(offset);
  const near = Math.max(0, 1 - distance);
  return {
    "--offset": offset.toFixed(3),
    "--near": near.toFixed(3),
    // Como numa mão de cartas, cada uma cobre a da esquerda. A central fica por cima.
    zIndex: String(near > 0.5 ? COUNT * 2 : COUNT + Math.round(offset)),
    opacity: Math.min(1, Math.max(0, (SIDE + 0.5 - distance) * 2)).toFixed(2),
    visibility: distance < SIDE + 0.5 ? "visible" : "hidden",
  } as const;
}

/** Posições iniciais. Depois delas, o movimento altera o estilo direto, sem renderizar. */
const START = ARCANA.map((_, index) => place(offsetOf(index, 0)) as CSSProperties);

type Drag = { x: number; from: number; pitch: number; moved: boolean; time: number; speed: number };

/** As 22 cartas abertas em leque, como numa mão de baralho, em um carrossel sem fim. */
export function CardHand() {
  const list = useRef<HTMLUListElement>(null);
  const position = useRef(0);
  /** Para onde o leque está indo: cliques seguidos somam a partir daqui. */
  const goal = useRef(0);
  const frame = useRef(0);
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false);
  const [current, setCurrent] = useState(0);
  /** Carta em que o leque parou, para o leitor de tela. Vazio até a pessoa mexer nele. */
  const [settled, setSettled] = useState("");
  const card = ARCANA[current];

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function moveTo(next: number) {
    position.current = next;
    Array.from(list.current?.children ?? []).forEach((item, index) => {
      for (const [name, value] of Object.entries(place(offsetOf(index, next)))) {
        (item as HTMLElement).style.setProperty(name === "zIndex" ? "z-index" : name, value);
      }
    });
    setCurrent(wrap(Math.round(next)));
  }

  function settleAt(target: number) {
    moveTo(target);
    setSettled(ARCANA[wrap(target)].name);
  }

  function glideTo(target: number) {
    goal.current = target;
    cancelAnimationFrame(frame.current);
    if (reducedMotion()) {
      settleAt(target);
      return;
    }
    let last: number | undefined;
    const step = (now: number) => {
      const rest = target - position.current;
      if (Math.abs(rest) < 0.002) {
        settleAt(target);
        return;
      }
      const elapsed = last === undefined ? 16 : Math.min(now - last, 50);
      moveTo(position.current + rest * (1 - Math.exp(-elapsed / 110)));
      last = now;
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  const turn = (cards: number) => glideTo(goal.current + cards);

  function grab(event: PointerEvent<HTMLUListElement>) {
    if (event.button !== 0) return;
    cancelAnimationFrame(frame.current);
    dragged.current = false;
    drag.current = {
      x: event.clientX,
      from: position.current,
      pitch: event.currentTarget.children[0].clientWidth * PITCH,
      moved: false,
      time: event.timeStamp,
      speed: 0,
    };
  }

  function pull(event: PointerEvent<HTMLUListElement>) {
    const hold = drag.current;
    if (!hold) return;
    const distance = event.clientX - hold.x;
    if (!hold.moved) {
      if (Math.abs(distance) < 6) return;
      hold.moved = true;
      dragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const next = hold.from - distance / hold.pitch;
    const elapsed = Math.max(1, event.timeStamp - hold.time);
    hold.speed = hold.speed * 0.6 + ((next - position.current) / elapsed) * 0.4;
    hold.time = event.timeStamp;
    moveTo(next);
  }

  function release(event: PointerEvent<HTMLUListElement>) {
    const hold = drag.current;
    if (!hold) return;
    drag.current = null;
    // Quem para o dedo antes de soltar não quer impulso.
    const speed = event.timeStamp - hold.time > 80 ? 0 : hold.speed;
    glideTo(Math.round(position.current + speed * 180));
  }

  function pick(event: MouseEvent, index: number) {
    const offset = Math.round(offsetOf(index, goal.current));
    if (dragged.current) event.preventDefault();
    else if (offset !== 0) {
      event.preventDefault();
      turn(offset);
    }
    dragged.current = false;
  }

  function press(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") turn(-1);
    else if (event.key === "ArrowRight") turn(1);
    else return;
    event.preventDefault();
  }

  return (
    <div
      className={styles.hand}
      role="group"
      aria-roledescription="carrossel"
      aria-label="As 22 cartas"
      onKeyDown={press}
    >
      <ul
        ref={list}
        className={styles.cards}
        onPointerDown={grab}
        onPointerMove={pull}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
      >
        {ARCANA.map(({ name }, index) => (
          <li key={name} style={START[index]}>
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
            <Arrow d="M12 3L5 10l7 7" />
          </button>
          <Link href={arcanumPath(current)}>Ler a carta</Link>
          <button type="button" aria-label="Próxima carta" onClick={() => turn(1)}>
            <Arrow d="M8 3l7 7-7 7" />
          </button>
        </div>
      </div>
    </div>
  );
}

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="2.5" />
  </svg>
);
