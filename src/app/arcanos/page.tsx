import Image from "next/image";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { ARCANA, arcanumPath, cardImage } from "@/lib/arcana";
import { pageMetadata } from "@/lib/site";
import styles from "./arcanos.module.css";

export const metadata = pageMetadata({
  title: "Os 22 Arcanos Maiores do tarot e seus significados",
  description:
    "Conheça as 22 cartas dos Arcanos Maiores, do Louco ao Mundo, e o que cada uma diz sobre relacionamentos, trabalho, dinheiro e bem-estar.",
  path: "/arcanos",
  banner: { file: "deck.jpg", alt: "As cartas A Estrela, O Sol e A Lua sobre uma paisagem." },
});

export default function ArcanaPage() {
  return (
    <Shell
      current="/arcanos"
      scene="road"
      method={
        <p>
          Os três arcanos partem da data de nascimento: somamos os algarismos e reduzimos até chegar
          a uma destas 22 cartas. Seguimos a numeração Rider-Waite-Smith, com a Força no VIII e a
          Justiça no XI.
        </p>
      }
    >
      <div className={styles.index}>
        <h1>Os 22 arcanos</h1>
        <p>Escolha uma carta para ler o que ela diz.</p>
        <ul className={styles.grid}>
          {ARCANA.map(({ name, numeral }, index) => (
            <li key={name}>
              <Link href={arcanumPath(index)}>
                <Image
                  src={cardImage(index)}
                  alt=""
                  width={960}
                  height={1655}
                  sizes="(min-width: 960px) 11rem, 30vw"
                />
                <span>{numeral}</span>
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}
