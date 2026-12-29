import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Interpretation } from "@/components/Interpretation";
import { Shell } from "@/components/Shell";
import { ARCANA, arcanumPath, arcanumSlug, cardImage } from "@/lib/arcana";
import { ANNUAL } from "@/lib/readings/annual";
import { PERSONAL } from "@/lib/readings/personal";
import { RELATIONSHIP } from "@/lib/readings/relationship";
import { pageMetadata } from "@/lib/site";
import styles from "../arcanos.module.css";

/** As âncoras são usadas pelos links de compartilhamento, em lib/share.ts. */
const SECTIONS = [
  {
    id: "pessoal",
    tab: "Pessoal",
    title: "Como arcano pessoal",
    kind: "personal",
    readings: PERSONAL,
    href: "/arcano-pessoal",
    invite: "Descubra seu arcano pessoal",
  },
  {
    id: "anual",
    tab: "Anual",
    title: "Como arcano anual",
    kind: "annual",
    readings: ANNUAL,
    href: "/arcano-anual",
    invite: "Descubra seu arcano anual",
  },
  {
    id: "relacionamento",
    tab: "Relacionamento",
    title: "Como arcano do relacionamento",
    kind: "relationship",
    readings: RELATIONSHIP,
    href: "/arcano-do-relacionamento",
    invite: "Descubra o arcano de vocês",
  },
] as const;

export function generateStaticParams() {
  return ARCANA.map((_, index) => ({ slug: arcanumSlug(index) }));
}

async function findArcanum(params: PageProps<"/arcanos/[slug]">["params"]) {
  const { slug } = await params;
  const index = ARCANA.findIndex((_, i) => arcanumSlug(i) === slug);
  if (index < 0) notFound();
  return index;
}

export async function generateMetadata({
  params,
}: PageProps<"/arcanos/[slug]">): Promise<Metadata> {
  const index = await findArcanum(params);
  const { name, numeral, keywords } = ARCANA[index];
  return pageMetadata({
    title: `${name} no tarot: significado no amor, trabalho e dinheiro`,
    description: `${name} (${numeral}): ${keywords.toLowerCase()}. Veja o que a carta diz como arcano pessoal, anual e do relacionamento.`,
    path: arcanumPath(index),
    banner: {
      file: `${String(index).padStart(2, "0")}.jpg`,
      alt: `Carta ${name} do tarot Rider-Waite-Smith sobre uma paisagem com sol.`,
    },
  });
}

export default async function ArcanumPage({ params }: PageProps<"/arcanos/[slug]">) {
  const index = await findArcanum(params);
  const card = ARCANA[index];
  const previous = (index + ARCANA.length - 1) % ARCANA.length;
  const next = (index + 1) % ARCANA.length;

  return (
    <Shell
      current="/arcanos"
      scene="road"
      method={
        <p>
          Os três arcanos partem da data de nascimento: somamos os algarismos e reduzimos até chegar
          a um dos 22 Arcanos Maiores. A mesma carta ganha um sentido próprio em cada leitura.
        </p>
      }
    >
      <div className={styles.arcanum}>
        <Image
          className={styles.picture}
          src={cardImage(index)}
          alt={`Carta ${card.name} do tarot Rider-Waite-Smith`}
          width={960}
          height={1655}
          preload
          sizes="(min-width: 960px) 24rem, 60vw"
        />
        <article className={styles.plate}>
          <header>
            <p className={styles.numeral}>{card.numeral}</p>
            <h1>{card.name}</h1>
            <p className={styles.keywords}>{card.keywords}</p>
            <nav aria-label="Leituras desta carta" className={styles.jump}>
              {SECTIONS.map(({ id, tab }) => (
                <a key={id} href={`#${id}`}>
                  {tab}
                </a>
              ))}
            </nav>
          </header>
          {SECTIONS.map(({ id, title, kind, readings, href, invite }) => (
            <section key={id} id={id} className={styles.section}>
              <h2>{title}</h2>
              <Interpretation opening={card[kind]} reading={readings[index]} />
              <Link href={href} className={styles.invite}>
                {invite}
              </Link>
            </section>
          ))}
          <nav aria-label="Outras cartas" className={styles.siblings}>
            <Link href={arcanumPath(previous)}>
              <span>Anterior</span>
              {ARCANA[previous].name}
            </Link>
            <Link href={arcanumPath(next)}>
              <span>Próxima</span>
              {ARCANA[next].name}
            </Link>
          </nav>
        </article>
      </div>
    </Shell>
  );
}
