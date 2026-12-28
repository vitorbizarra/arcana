import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/site";
import garden from "@/scenes/garden.jpg";
import road from "@/scenes/road.jpg";
import union from "@/scenes/union.jpg";
import wheel from "@/scenes/wheel.jpg";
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
    scene: garden,
    title: "Arcano pessoal",
    text: "A carta que acompanha você por toda a vida.",
  },
  {
    href: "/arcano-anual",
    scene: wheel,
    title: "Arcano anual",
    text: "A carta do seu ano e o dia em que a leitura começa.",
  },
  {
    href: "/arcano-do-relacionamento",
    scene: union,
    title: "Arcano do relacionamento",
    text: "A carta que nasce do encontro de duas pessoas.",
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
            Os três arcanos partem da data de nascimento. Somamos os algarismos e reduzimos até
            chegar a um dos 22 Arcanos Maiores. O pessoal nunca muda. O anual se renova a cada
            aniversário. O do relacionamento une os arcanos pessoais de duas pessoas.
          </p>
          <p>
            Há escolas que calculam de outras formas. Aqui seguimos a numeração Rider-Waite-Smith,
            com a Força no VIII e a Justiça no XI.
          </p>
        </>
      }
    >
      <Hero
        wide
        title="Arcana"
        lede="Descubra as cartas da sua vida, do seu ano e dos seus encontros."
      >
        <div className={styles.doors}>
          {DOORS.map(({ href, scene, title, text }) => (
            <Link key={href} href={href} className={styles.door}>
              <span className={styles.card}>
                <Image src={scene} alt="" fill sizes="(min-width: 960px) 30rem, 10rem" />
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
