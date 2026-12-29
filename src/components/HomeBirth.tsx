"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatDate } from "@/lib/calc";
import { setSessionBirth, useSessionBirth } from "@/lib/sessionBirth";
import { BirthForm } from "./BirthForm";
import calculator from "./Calculator.module.css";
import styles from "./HomeBirth.module.css";

/** Primeiro passo do site: uma data só, e as cartas dela já calculadas. */
export function HomeBirth() {
  const router = useRouter();
  const birth = useSessionBirth();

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
