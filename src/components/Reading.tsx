"use client";

import Image from "next/image";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { ARCANA, cardImage } from "@/lib/arcana";
import type { Reduction } from "@/lib/calc";
import { CardBack } from "./CardBack";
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

/** Carta que começa de costas e vira ao aparecer. */
export function Card({ arcanum }: { arcanum: number }) {
  const id = useId();
  return (
    <div className={styles.card}>
      <div className={styles.back}>
        <CardBack id={id} />
      </div>
      <div className={styles.face}>
        <Image
          src={cardImage(arcanum)}
          alt={`Carta ${ARCANA[arcanum].name} do tarot Rider-Waite-Smith`}
          fill
          loading="eager"
          sizes="300px"
        />
      </div>
    </div>
  );
}

export function Plate({ arcanum, children }: { arcanum: number; children: ReactNode }) {
  const card = ARCANA[arcanum];
  return (
    <article className={styles.plate}>
      <p className={styles.numeral}>{card.numeral}</p>
      <h2>{card.name}.</h2>
      <p className={styles.keywords}>{card.keywords}</p>
      {children}
      <a className={styles.again} href="#calcular">
        Calcular outra data
      </a>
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
