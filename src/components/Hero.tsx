import type { ReactNode } from "react";
import styles from "./Hero.module.css";

/** Primeira tela: a arte aparece em cima e esta placa fica embaixo, como o título de uma carta. */
export function Hero({
  title,
  lede,
  children,
}: {
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.hero}>
      <div className={styles.plate}>
        <h1>{title}</h1>
        <p>{lede}</p>
        {children}
      </div>
    </div>
  );
}
