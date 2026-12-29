"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { ARCANA, arcanumPath, cardImage } from "@/lib/arcana";
import type { Reduction } from "@/lib/calc";
import { visibleById } from "@/lib/dom";
import { reducedMotion } from "@/lib/motion";
import type { Excerpt } from "@/lib/readings/excerpts";
import { arcanumStory, type ShareKind } from "@/lib/share";
import { Burst } from "./Burst";
import { CardBack } from "./CardBack";
import { Counting, countingTime, type Count } from "./Counting";
import { HERO_ID } from "./Hero";
import { ShareButton } from "./ShareButton";
import styles from "./Calculator.module.css";

/** Formulário e leitura ocupam o mesmo lugar: quem entra recebe o foco no topo da página. */
function enter(element: HTMLElement | null) {
  element?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

export const enterForm = () => enter(visibleById(HERO_ID));

export function backToForm(clearResult: () => void) {
  flushSync(clearResult);
  enterForm();
}

/** Área do resultado, no lugar do formulário. */
export function Spread({
  label,
  counting,
  children,
}: {
  label: string;
  /** Conta mostrada sobre o maço: a carta espera por ela para virar. */
  counting?: Count;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => enter(ref.current), []);

  return (
    <section
      ref={ref}
      tabIndex={-1}
      className={styles.spread}
      style={counting && ({ "--count": `${countingTime(counting)}s` } as CSSProperties)}
      aria-label={label}
    >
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

/** Conta de um arcano, que termina no número da carta. */
export const countOf = ({ steps, arcanum }: Reduction): Count => ({
  steps,
  result: ARCANA[arcanum].numeral,
});

type TurningProps = {
  /** Sai de um maço embaralhado. */
  shuffle?: boolean;
  /** Raios e estrelas se abrem atrás dela ao virar. */
  burst?: boolean;
  counting?: Count;
};

/** Carta que começa de costas e vira ao aparecer. */
export function TurningCard({
  shuffle,
  burst,
  counting,
  children,
}: TurningProps & { children: ReactNode }) {
  const id = useId();
  return (
    <div
      className={styles.card}
      onPointerDown={tilt}
      onPointerMove={tilt}
      onPointerLeave={settle}
      onPointerCancel={settle}
    >
      {burst && <Burst />}
      {counting && <Counting count={counting} />}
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
        <div className={styles.face}>{children}</div>
      </div>
    </div>
  );
}

/** Carta de um arcano. */
export function Card({ arcanum, ...turning }: TurningProps & { arcanum: number }) {
  return (
    <TurningCard {...turning}>
      <Image
        src={cardImage(arcanum)}
        alt={`Carta ${ARCANA[arcanum].name} do tarot Rider-Waite-Smith`}
        fill
        draggable={false}
        loading="eager"
        sizes="(min-width: 960px) 24rem, 76vw"
      />
    </TurningCard>
  );
}

/** Carta principal. No celular ela encolhe com a rolagem e segue presa no topo com o nome. */
export function Stage({ arcanum, counting }: { arcanum: number; counting?: Count }) {
  const { name, numeral } = ARCANA[arcanum];
  return (
    <div className={styles.stage}>
      <Card arcanum={arcanum} counting={counting} shuffle burst />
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
  excerpts,
  onReset,
  children,
}: {
  kind: ShareKind;
  title: string;
  arcanum: number;
  excerpts: Excerpt[];
  /** Sem ela, a leitura não oferece outro cálculo. */
  onReset?: () => void;
  children: ReactNode;
}) {
  const card = ARCANA[arcanum];
  return (
    <article className={styles.plate}>
      <h1>{title}</h1>
      <p className={styles.numeral}>{card.numeral}</p>
      <h2>{card.name}</h2>
      <p className={styles.keywords}>{card.keywords}</p>
      <div className={styles.share}>
        <ShareButton content={arcanumStory(kind, arcanum)} excerpts={excerpts} />
      </div>
      {children}
      {onReset && (
        <div className={styles.actions}>
          <button type="button" className={styles.action} onClick={onReset}>
            Calcular outra data
          </button>
        </div>
      )}
      <p className={styles.more}>
        <Link href={arcanumPath(arcanum)}>Conheça a carta {card.name}</Link>
      </p>
    </article>
  );
}

export function Sum({ reduction }: { reduction: Pick<Reduction, "steps"> & Partial<Reduction> }) {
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
