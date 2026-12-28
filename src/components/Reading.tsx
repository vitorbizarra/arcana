"use client";

import Image from "next/image";
import {
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { ARCANA, cardImage } from "@/lib/arcana";
import type { Reduction } from "@/lib/calc";
import { reducedMotion } from "@/lib/motion";
import { AREAS, type Area, type PairReading, type SoloReading } from "@/lib/readings/types";
import type { ShareKind } from "@/lib/share";
import { CardBack } from "./CardBack";
import { HERO_ID } from "./Hero";
import { ShareButton } from "./ShareButton";
import styles from "./Calculator.module.css";

/** Formulário e leitura ocupam o mesmo lugar: quem entra recebe o foco no topo da página. */
function enter(element: HTMLElement | null) {
  element?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

export function backToForm(clearResult: () => void) {
  flushSync(clearResult);
  enter(document.getElementById(HERO_ID));
}

/** Área do resultado, no lugar do formulário. */
export function Spread({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => enter(ref.current), []);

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

/** Carta principal. No celular ela encolhe com a rolagem e segue presa no topo com o nome. */
export function Stage({ arcanum }: { arcanum: number }) {
  const { name, numeral } = ARCANA[arcanum];
  return (
    <div className={styles.stage}>
      <Card arcanum={arcanum} shuffle />
      <p className={styles.caption} aria-hidden="true">
        <span>{numeral}</span>
        {name}
      </p>
    </div>
  );
}

export function Plate({
  kind,
  title,
  arcanum,
  onReset,
  children,
}: {
  kind: ShareKind;
  title: string;
  arcanum: number;
  onReset: () => void;
  children: ReactNode;
}) {
  const card = ARCANA[arcanum];
  return (
    <article className={styles.plate}>
      <h1>{title}</h1>
      <p className={styles.numeral}>{card.numeral}</p>
      <h2>{card.name}</h2>
      <p className={styles.keywords}>{card.keywords}</p>
      {children}
      <div className={styles.actions}>
        <ShareButton kind={kind} arcanum={arcanum} />
        <button type="button" className={styles.action} onClick={onReset}>
          Calcular outra data
        </button>
      </div>
    </article>
  );
}

/** Texto da carta: abertura, aprofundamento, âmbitos da vida e uma sugestão. */
export function Interpretation({
  opening,
  reading,
}: {
  opening: string;
  reading: SoloReading | PairReading;
}) {
  const texts: Partial<Record<Area, string>> = reading;
  return (
    <>
      <p className={styles.text}>{opening}</p>
      <p className={styles.text}>{reading.more}</p>
      <div className={styles.areas}>
        {(Object.keys(AREAS) as Area[]).map(
          (area) =>
            texts[area] && (
              <section key={area}>
                <h3>{AREAS[area]}</h3>
                <p>{texts[area]}</p>
              </section>
            ),
        )}
      </div>
      <section className={styles.tip}>
        <h3>Sugestão</h3>
        <p>{reading.tip}</p>
      </section>
    </>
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
