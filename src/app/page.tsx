import Link from "next/link";
import { CardBack } from "@/components/CardBack";
import { Hero } from "@/components/Hero";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/site";
import road from "@/scenes/road.jpg";
import styles from "./home.module.css";

const home = pageMetadata({
  title: "Arcana: calcule seu arcano pessoal, anual e do relacionamento",
  description:
    "Calcule de graça seu arcano pessoal, o arcano do seu ano e o arcano do relacionamento pela data de nascimento, com as cartas do tarot Rider-Waite.",
  path: "/",
});

// O título da página inicial já traz o nome do site.
export const metadata = {
  ...home,
  title: { absolute: "Arcana: calcule seu arcano pessoal, anual e do relacionamento" },
};

const DOORS = [
  {
    href: "/arcano-pessoal",
    title: "Arcano pessoal",
    text: "A carta que acompanha você por toda a vida.",
  },
  {
    href: "/arcano-anual",
    title: "Arcano anual",
    text: "A carta do seu ano e o dia em que a leitura começa.",
  },
] as const;

export default function Home() {
  return (
    <Shell
      current="/"
      scene={road}
      method={
        <>
          <p>
            Os dois arcanos partem da sua data de nascimento. Somamos os algarismos e reduzimos até
            chegar a um dos 22 Arcanos Maiores. O pessoal nunca muda. O anual se renova a cada
            aniversário.
          </p>
          <p>
            Há escolas que calculam de outras formas. Aqui seguimos a numeração Rider-Waite-Smith,
            com a Força no VIII e a Justiça no XI.
          </p>
        </>
      }
    >
      <Hero
        title="Arcana"
        lede="Descubra a carta que acompanha a sua vida e a carta que rege o seu ano."
      >
        <div className={styles.doors}>
          {DOORS.map(({ href, title, text }) => (
            <Link key={href} href={href} className={styles.door}>
              <span className={styles.card}>
                <CardBack id={`roses${href.replace("/", "-")}`} />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </Hero>
    </Shell>
  );
}
