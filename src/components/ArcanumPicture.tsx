"use client";

import Image from "next/image";
import { useState } from "react";
import { cardImage } from "@/lib/arcana";
import type { CardSymbol } from "@/lib/symbols";
import styles from "./ArcanumPicture.module.css";

type Props = { arcanum: number; name: string; symbols: CardSymbol[] };

/** Carta com pontos numerados: cada um explica um detalhe do desenho. */
export function ArcanumPicture({ arcanum, name, symbols }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className={styles.picture} aria-label={`Símbolos da carta ${name}`}>
      <div className={styles.frame}>
        <Image
          src={cardImage(arcanum)}
          alt={`Carta ${name} do tarot Rider-Waite-Smith`}
          width={960}
          height={1655}
          preload
          sizes="(min-width: 960px) 24rem, 76vw"
        />
        {symbols.map((symbol, i) => (
          <button
            key={symbol.name}
            type="button"
            className={styles.dot}
            style={{ left: `${symbol.x}%`, top: `${symbol.y}%` }}
            aria-label={symbol.name}
            aria-pressed={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
      <div className={styles.caption} aria-live="polite">
        <p hidden={open !== null}>Toque nos números para conhecer os símbolos da carta.</p>
        {symbols.map((symbol, i) => (
          <p key={symbol.name} hidden={open !== i}>
            <strong>{symbol.name}</strong>
            {symbol.text}
          </p>
        ))}
      </div>
    </section>
  );
}
