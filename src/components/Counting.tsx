import type { CSSProperties } from "react";
import { ARCANA } from "@/lib/arcana";
import type { Reduction } from "@/lib/calc";
import styles from "./Counting.module.css";

/** Segundos: espera inicial, tempo da soma e tempo de cada número seguinte. */
const WAIT = 0.2;
const TERMS = 0.9;
const NEXT = 0.4;

/** Quanto a conta leva até a carta virar. */
export const countingTime = ({ steps }: Reduction) => WAIT + TERMS + NEXT * (steps.length + 1);

/**
 * A conta da data sobre o maço: os algarismos saltam, viram o total e, por fim, o número
 * da carta. É só visual: a conta escrita continua no fim da leitura.
 */
export function Counting({ reduction }: { reduction: Reduction }) {
  const [terms] = reduction.steps[0].split(" = ");
  const totals = reduction.steps.map((step) => step.split(" = ")[1]);
  const numbers = [...totals, ARCANA[reduction.arcanum].numeral];
  return (
    <div
      className={styles.counting}
      style={
        { "--start": `${WAIT}s`, "--length": `${countingTime(reduction) - WAIT}s` } as CSSProperties
      }
      aria-hidden="true"
    >
      <p
        className={styles.terms}
        style={{ "--start": `${WAIT}s`, "--length": `${TERMS}s` } as CSSProperties}
      >
        {terms.split("+").map((term, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>
            {i > 0 && "+"}
            {term}
          </span>
        ))}
      </p>
      {numbers.map((number, i) => (
        <p
          key={i}
          style={
            { "--start": `${WAIT + TERMS + NEXT * i}s`, "--length": `${NEXT}s` } as CSSProperties
          }
        >
          {number}
        </p>
      ))}
    </div>
  );
}
