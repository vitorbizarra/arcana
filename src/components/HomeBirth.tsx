"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatDate, isBirthday } from "@/lib/calc";
import { useRememberedBirth } from "@/lib/remembered";
import { setSessionBirth, useSessionBirth } from "@/lib/sessionBirth";
import { readBirthDate } from "./BirthDateFields";
import { BirthForm } from "./BirthForm";
import calculator from "./Calculator.module.css";
import { PetalRain } from "./PetalRain";
import { useToday } from "./useToday";
import styles from "./HomeBirth.module.css";

/** Primeiro passo do site: uma data só, e as cartas dela já calculadas. */
export function HomeBirth() {
  const router = useRouter();
  const birth = useSessionBirth();
  const remembered = useRememberedBirth();
  const date = useToday();
  const [dismissed, setDismissed] = useState(false);

  // Só quem informou a data nesta visita, ou pediu para lembrá-la, recebe os parabéns.
  const known = birth ?? (remembered && readBirthDate(remembered).date);
  if (known && date && !dismissed && isBirthday(known, date)) {
    return (
      <section className={styles.birth} aria-labelledby="comece">
        <PetalRain />
        <div>
          <h2 id="comece">Feliz aniversário!</h2>
          <p>Seu novo ciclo começa hoje, com uma carta nova para o ano.</p>
        </div>
        <div className={`${styles.ready} ${styles.birthday}`}>
          <Link
            href="/arcano-anual"
            className={`${calculator.action} ${calculator.primary}`}
            onClick={() => setSessionBirth(known)}
          >
            Revelar a carta do meu ano
          </Link>
          <button
            type="button"
            className={calculator.action}
            onClick={() => {
              setDismissed(true);
              setSessionBirth(null);
            }}
          >
            Usar outra data
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.birth} aria-labelledby="comece">
      <div>
        <h2 id="comece">{birth ? "Suas cartas estão prontas" : "Comece pela sua data"}</h2>
        <p>
          {birth
            ? `Para quem nasceu em ${formatDate(birth)}.`
            : "Com ela você vê seu arcano pessoal e o do seu ano."}
        </p>
      </div>
      {birth ? (
        <div className={styles.ready}>
          <Link href="/arcano-pessoal" className={`${calculator.action} ${calculator.primary}`}>
            Arcano pessoal
          </Link>
          <Link href="/arcano-anual" className={`${calculator.action} ${calculator.primary}`}>
            Arcano anual
          </Link>
          <button
            type="button"
            className={calculator.action}
            onClick={() => setSessionBirth(null)}
          >
            Trocar a data
          </button>
        </div>
      ) : (
        <BirthForm
          submit="Revelar minha carta"
          className={styles.form}
          onBirth={(date) => {
            setSessionBirth(date);
            router.push("/arcano-pessoal");
          }}
        />
      )}
    </section>
  );
}
