import Link from "next/link";
import { ARCANA, arcanumPath } from "@/lib/arcana";
import { meeting } from "@/lib/together";
import styles from "./Calculator.module.css";

/** Como a carta da vida conversa com a carta do ano. */
export function Together({ personal, annual }: { personal: number; annual: number }) {
  const { text, question } = meeting(personal, annual);
  return (
    <section className={styles.together}>
      <h3>Com o seu arcano pessoal</h3>
      <p>
        Sua carta da vida é{" "}
        <Link href={`${arcanumPath(personal)}#pessoal`}>
          {ARCANA[personal].name} ({ARCANA[personal].numeral})
        </Link>
        .
      </p>
      <p>{text}</p>
      <p>
        <strong>Uma pergunta para o ano:</strong> {question}
      </p>
    </section>
  );
}
