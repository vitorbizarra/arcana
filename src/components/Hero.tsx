import type { ReactNode } from "react";
import styles from "./Hero.module.css";

type Props = {
  title: string;
  lede: string;
  /** Placa mais larga no desktop. */
  wide?: boolean;
  children: ReactNode;
};

/** Primeira tela: a arte aparece em cima e esta placa fica embaixo, como o título de uma carta. */
export function Hero({ title, lede, wide, children }: Props) {
  return (
    <div className={styles.hero} id="calcular">
      <div className={styles.plate} data-wide={wide}>
        <h1>{title}</h1>
        <p>{lede}</p>
        {children}
      </div>
    </div>
  );
}
