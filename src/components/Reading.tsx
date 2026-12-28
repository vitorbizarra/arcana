"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ARCANA, cardImage } from "@/lib/arcana";
import type { Reduction } from "@/lib/calc";
import { reducedMotion } from "@/lib/motion";
import type { ShareKind } from "@/lib/share";
import { CardBack } from "./CardBack";
import { ShareButton } from "./ShareButton";
import styles from "./Calculator.module.css";

/** Área do resultado. Recebe o foco e entra na tela assim que aparece. */
export function Spread({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <section ref={ref} tabIndex={-1} className={styles.spread} aria-label={label}>
      {children}
    </section>
  );
}

/** Quantas cartas se misturam à escolhida antes de ela virar. */
const DECK = [0, 1, 2, 3];

/** Inclina a carta na direção do ponteiro ou do dedo. */
function tilt(event: PointerEvent<HTMLDivElement>) {
  if (reducedMotion()) return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
  const y = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
  card.style.setProperty("--turn-x", `${(0.5 - y) * 18}deg`);
  card.style.setProperty("--turn-y", `${(x - 0.5) * 22}deg`);
  card.style.setProperty("--light-x", `${x * 100}%`);
  card.style.setProperty("--light-y", `${y * 100}%`);
  card.style.setProperty("--light", "1");
}

function settle(event: PointerEvent<HTMLDivElement>) {
  for (const name of ["--turn-x", "--turn-y", "--light"]) {
    event.currentTarget.style.removeProperty(name);
  }
}

/** Carta que começa de costas e vira ao aparecer. Com `shuffle`, sai de um maço embaralhado. */
export function Card({ arcanum, shuffle }: { arcanum: number; shuffle?: boolean }) {
  const id = useId();
  return (
    <div
      className={styles.card}
      onPointerDown={tilt}
      onPointerMove={tilt}
      onPointerLeave={settle}
      onPointerCancel={settle}
    >
      {shuffle &&
        DECK.map((i) => (
          <div
            key={i}
            className={styles.deck}
            style={{ "--side": i % 2 ? 1 : -1, "--i": i } as CSSProperties}
          >
            <CardBack id={`${id}-${i}`} />
          </div>
        ))}
      <div className={styles.tilt}>
        <div className={styles.back}>
          <CardBack id={id} />
        </div>
        <div className={styles.face}>
          <Image
            src={cardImage(arcanum)}
            alt={`Carta ${ARCANA[arcanum].name} do tarot Rider-Waite-Smith`}
            fill
            draggable={false}
            loading="eager"
            sizes="(min-width: 960px) 24rem, 76vw"
          />
        </div>
      </div>
    </div>
  );
}

export function Plate({
  kind,
  arcanum,
  children,
}: {
  kind: ShareKind;
  arcanum: number;
  children: ReactNode;
}) {
  const card = ARCANA[arcanum];
  return (
    <article className={styles.plate}>
      <p className={styles.numeral}>{card.numeral}</p>
      <h2>{card.name}.</h2>
      <p className={styles.keywords}>{card.keywords}</p>
      {children}
      <div className={styles.actions}>
        <ShareButton kind={kind} arcanum={arcanum} />
        <a className={styles.action} href="#calcular">
          Calcular outra data
        </a>
      </div>
    </article>
  );
}

export function Sum({ reduction }: { reduction: Reduction }) {
  return (
    <p className={styles.math}>
      <span>A conta</span>
      {reduction.steps.map((step) => (
        <span key={step}>{step}</span>
      ))}
      {reduction.arcanum === 0 && <span>22 = O Louco (0)</span>}
    </p>
  );
}
