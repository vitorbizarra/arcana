import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ARCANA, arcanumPath, cardImage } from "@/lib/arcana";
import { annualCycle, type CivilDate } from "@/lib/calc";
import styles from "./Timeline.module.css";

/** Quantos anos aparecem antes e depois do atual. */
const SPAN = 4;

/** Arcanos anuais de quem nasceu na data, em volta do ciclo em vigor. */
export function Timeline({ birth, currentYear }: { birth: CivilDate; currentYear: number }) {
  const [all, setAll] = useState(false);
  const recent = Math.max(birth.year, currentYear - SPAN);
  const first = all ? birth.year : recent;
  const years = Array.from({ length: currentYear + SPAN - first + 1 }, (_, i) => first + i);

  return (
    <section className={styles.timeline}>
      <h3>Sua linha do tempo</h3>
      <p>Cada ano vai de um aniversário ao outro. O que você viveu em cada carta?</p>
      {recent > birth.year && (
        <button type="button" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Mostrar só os anos próximos" : "Mostrar desde o nascimento"}
        </button>
      )}
      <ol>
        {years.map((year) => {
          const { arcanum, end } = annualCycle(birth, year);
          const { name, numeral, keywords } = ARCANA[arcanum];
          const current = year === currentYear;
          return (
            <li key={year} aria-current={current ? "true" : undefined}>
              <Image src={cardImage(arcanum)} alt="" width={960} height={1655} sizes="3rem" />
              <div>
                <p className={styles.years}>
                  {year === end.year ? year : `${year} a ${end.year}`}
                  {current && " · agora"}
                </p>
                <Link href={`${arcanumPath(arcanum)}#anual`}>
                  {name} ({numeral})
                </Link>
                <p>{keywords}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
