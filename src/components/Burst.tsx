import type { CSSProperties } from "react";
import styles from "./Burst.module.css";

const at = (radius: number, turn: number) =>
  `${(Math.sin(turn) * radius).toFixed(1)} ${(-Math.cos(turn) * radius).toFixed(1)}`;

const RAYS = 24;

/** Raios retos, alternando longos e curtos, como os do sol do cenário. */
const rays = (long: boolean) =>
  Array.from({ length: RAYS }, (_, i) => i)
    .filter((i) => (i % 2 === 0) === long)
    .map((i) => {
      const turn = (i / RAYS) * Math.PI * 2;
      return `M${at(45, turn - 0.09)}L${at(long ? 98 : 80, turn)}L${at(45, turn + 0.09)}Z`;
    })
    .join("");

const LONG = rays(true);
const SHORT = rays(false);

const STARS = Array.from({ length: 9 }, (_, i) => {
  const turn = (i / 9) * Math.PI * 2 + 0.35;
  const reach = i % 2 ? 104 : 122;
  return {
    "--x": `${(Math.sin(turn) * reach).toFixed(1)}cqw`,
    "--y": `${(-Math.cos(turn) * reach).toFixed(1)}cqw`,
    "--delay": `${(i % 3) * 0.07}s`,
  };
});

/** Clarão desenhado que se abre atrás da carta quando ela vira. */
export const Burst = () => (
  <div className={styles.burst} aria-hidden="true">
    <svg className={styles.rays} viewBox="-100 -100 200 200">
      <g stroke="var(--ink)" strokeWidth="1.1" strokeLinejoin="round">
        <path d={SHORT} fill="#dfae3a" />
        <path d={LONG} fill="var(--sun)" />
      </g>
    </svg>
    {STARS.map((style, i) => (
      <svg key={i} className={styles.star} style={style as CSSProperties} viewBox="-10 -10 20 20">
        <path
          d="M0-9L1.8-1.8L9 0L1.8 1.8L0 9L-1.8 1.8L-9 0L-1.8-1.8Z"
          fill="var(--sun)"
          stroke="var(--ink)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    ))}
  </div>
);
