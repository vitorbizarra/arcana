import type { CSSProperties } from "react";
import { Petal } from "./Petal";
import styles from "./PetalRain.module.css";

const PETALS = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  "--size": `${1.1 + ((i * 7) % 5) * 0.16}rem`,
  "--duration": `${6 + ((i * 5) % 5)}s`,
  "--delay": `${((i * 11) % 9) * 0.45}s`,
}));

/** Chuva de pétalas do aniversário. Cai duas vezes e termina. */
export const PetalRain = () => (
  <div className={styles.rain} aria-hidden="true">
    {PETALS.map((style, i) => (
      <span key={i} style={style as CSSProperties}>
        <Petal />
      </span>
    ))}
  </div>
);
