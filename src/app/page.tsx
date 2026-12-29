import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Hero } from "@/components/Hero";
import { sceneSources } from "@/components/Scene";
import { Shell } from "@/components/Shell";
import { WarmScenes } from "@/components/WarmScenes";
import { pageMetadata } from "@/lib/site";
import garden from "@/scenes/garden.jpg";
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
    name: "garden",
    scene: garden,
    title: "Arcano pessoal",
    text: "A carta que acompanha você por toda a vida.",
  },
  {
    href: "/arcano-anual",
    name: "wheel",
    scene: wheel,
    title: "Arcano anual",
    text: "A carta do seu ano e o dia em que a leitura começa.",
  },
  {
    href: "/arcano-do-relacionamento",
    name: "union",
    scene: union,
    title: "Arcano do relacionamento",
    text: "A carta que nasce do encontro de duas pessoas.",
  },
] as const;

const NEXT_SCENES = DOORS.flatMap(({ name }) => sceneSources(name));

export default function Home() {
  return (
    <Shell
      current="/"
      scene="road"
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
        lede="Três cartas do tarot, calculadas pela data de nascimento."
      >
        <WarmScenes sources={NEXT_SCENES} />
        <div className={styles.doors}>
          {DOORS.map(({ href, name, scene, title, text }) => (
            <Link key={href} href={href} className={styles.door}>
              {/* A arte da carta cresce até virar o cenário da página. */}
              <ViewTransition
                name={`scene-${name}`}
                share={{ home: "morph-back", default: "morph" }}
                default="none"
              >
                <span className={styles.card}>
                  <Image src={scene} alt="" fill sizes="(min-width: 960px) 30rem, 10rem" />
                </span>
              </ViewTransition>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className={styles.more}>
          <Link href="/carta-do-dia">Carta do dia</Link>
          <Link href="/tiragem">Três cartas</Link>
          <Link href="/arcanos">As 22 cartas</Link>
        </p>
      </Hero>
    </Shell>
  );
}
