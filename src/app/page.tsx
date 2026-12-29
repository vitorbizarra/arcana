import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { CardBack } from "@/components/CardBack";
import { CardHand } from "@/components/CardHand";
import { DailyTeaser } from "@/components/DailyTeaser";
import { HERO_ID } from "@/components/Hero";
import { HomeBirth } from "@/components/HomeBirth";
import { RobeCard } from "@/components/RobeCard";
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
    question: "Quem é você?",
    text: "A carta que acompanha você por toda a vida.",
  },
  {
    href: "/arcano-anual",
    name: "wheel",
    scene: wheel,
    title: "Arcano anual",
    question: "Que ano é este?",
    text: "A carta do seu ano e o dia em que a leitura começa.",
  },
  {
    href: "/arcano-do-relacionamento",
    name: "union",
    scene: union,
    title: "Arcano do relacionamento",
    question: "O que une vocês?",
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
      <WarmScenes sources={NEXT_SCENES} />
      <div className={styles.intro} id={HERO_ID} tabIndex={-1}>
        <div>
          <h1 translate="no">Arcana</h1>
          <p>Descubra as cartas da sua data de nascimento.</p>
        </div>
      </div>

      <div className={styles.sheet}>
        <HomeBirth />

        {DOORS.map(({ href, name, scene, title, question, text }) => (
          <Link key={href} href={href} className={`${styles.panel} ${styles.door}`}>
            {/* A arte da carta cresce até virar o cenário da página. */}
            <ViewTransition
              name={`scene-${name}`}
              share={{ home: "morph-back", default: "morph" }}
              default="none"
            >
              <span className={styles.art}>
                <Image src={scene} alt="" fill sizes="(min-width: 960px) 30rem, 10rem" />
              </span>
            </ViewTransition>
            <div className={styles.text}>
              <h2>{title}</h2>
              <h3>{question}</h3>
              <p>{text}</p>
            </div>
            <span className={styles.go}>Calcular</span>
          </Link>
        ))}

        <Link href="/cor-da-virada" className={`${styles.panel} ${styles.wide}`}>
          <div className={styles.fan}>
            {(["turquoise", "red", "yellow"] as const).map((color) => (
              <div key={color}>
                <RobeCard colors={[color]} top="" bottom="" />
              </div>
            ))}
          </div>
          <div className={styles.text}>
            <h2>Cor da virada</h2>
            <h3>Que cor vestir no Réveillon?</h3>
            <p>A cor do seu ano pessoal na numerologia e um jeito de usá-la na festa.</p>
          </div>
          <span className={styles.go}>Descobrir</span>
        </Link>

        <DailyTeaser />

        <Link href="/tiragem" className={styles.panel}>
          <div className={styles.fan}>
            {["a", "b", "c"].map((id) => (
              <div key={id}>
                <CardBack id={`fan-${id}`} />
              </div>
            ))}
          </div>
          <div className={styles.text}>
            <h2>Tiragem</h2>
            <h3>Pense numa pergunta</h3>
            <p>Três cartas: passado, presente e futuro, ou situação, obstáculo e conselho.</p>
          </div>
          <span className={styles.go}>Tirar as cartas</span>
        </Link>

        <section className={styles.deck} aria-labelledby="baralho">
          <div className={styles.deckTop}>
            <h2 id="baralho">As 22 cartas</h2>
            <Link href="/arcanos">Ver todas</Link>
          </div>
          <CardHand />
        </section>
      </div>
    </Shell>
  );
}
