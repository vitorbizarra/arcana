"use client";

import Image from "next/image";
import Link from "next/link";
import { ARCANA, cardImage } from "@/lib/arcana";
import {
  annualCycle,
  currentCycle,
  formatDate,
  isBirthday,
  personalArcanum,
  type AnnualCycle,
  type CivilDate,
  type Reduction,
} from "@/lib/calc";
import { spinWheel } from "@/lib/motion";
import { ANNUAL } from "@/lib/readings/annual";
import { excerptsOf } from "@/lib/readings/excerpts";
import { PERSONAL } from "@/lib/readings/personal";
import { setSessionBirth, useSessionBirth } from "@/lib/sessionBirth";
import { today } from "./BirthDateFields";
import { BirthForm } from "./BirthForm";
import { Hero } from "./Hero";
import { Interpretation } from "./Interpretation";
import { PetalRain } from "./PetalRain";
import { backToForm, countOf, Plate, Spread, Stage, Sum } from "./Reading";
import { Together } from "./Together";
import { Timeline } from "./Timeline";
import styles from "./Calculator.module.css";

type Kind = "personal" | "annual";

const READINGS = { personal: PERSONAL, annual: ANNUAL };

type Result = {
  birth: CivilDate;
  reduction: Reduction;
  /** O ciclo anual começa hoje. */
  birthday?: boolean;
  cycle?: { current: AnnualCycle; next: AnnualCycle };
};

function calculate(kind: Kind, birth: CivilDate): Result {
  if (kind === "personal") return { birth, reduction: personalArcanum(birth) };
  const current = currentCycle(birth, today());
  const next = annualCycle(birth, current.start.year + 1);
  return {
    birth,
    reduction: current,
    birthday: isBirthday(birth, today()),
    cycle: { current, next },
  };
}

export function Calculator({ kind, title, lede }: { kind: Kind; title: string; lede: string }) {
  // Quem já informou a data em outra página chega aqui com a carta calculada.
  const birth = useSessionBirth();

  if (birth) {
    const result = calculate(kind, birth);
    const count = countOf(result.reduction);
    return (
      <Spread
        key={formatDate(birth)}
        label={`Arcano de quem nasceu em ${formatDate(birth)}`}
        counting={count}
      >
        <Stage arcanum={result.reduction.arcanum} counting={count} />
        {result.birthday && <PetalRain />}
        <Reading
          kind={kind}
          title={title}
          result={result}
          onReset={() => backToForm(() => setSessionBirth(null))}
        />
      </Spread>
    );
  }

  return (
    <Hero title={title} lede={lede}>
      <BirthForm
        submit="Revelar arcano"
        onBirth={(date) => {
          if (kind === "annual") spinWheel();
          setSessionBirth(date);
        }}
      />
    </Hero>
  );
}

/** A mesma data serve para a outra leitura, sem digitar de novo. */
const OTHER = {
  personal: {
    href: "/arcano-anual",
    title: "E a carta do seu ano?",
    text: "A mesma data mostra o arcano que acompanha você até o próximo aniversário.",
    action: "Ver meu arcano anual",
  },
  annual: {
    href: "/arcano-pessoal",
    title: "E a carta da sua vida?",
    text: "A mesma data mostra o arcano que acompanha você em todos os anos.",
    action: "Ver meu arcano pessoal",
  },
} as const;

type ReadingProps = { kind: Kind; title: string; result: Result; onReset: () => void };

function Reading({ kind, title, result, onReset }: ReadingProps) {
  const { birth, reduction, birthday, cycle } = result;
  const other = OTHER[kind];
  const next = cycle && ARCANA[cycle.next.arcanum];
  return (
    <Plate
      kind={kind}
      title={title}
      arcanum={reduction.arcanum}
      excerpts={excerptsOf(READINGS[kind][reduction.arcanum])}
      onReset={onReset}
    >
      {cycle && (
        <div className={styles.period}>
          {birthday && <em>Feliz aniversário! Seu novo ciclo começa hoje.</em>}
          <p>
            Leitura a partir de <strong>{formatDate(cycle.current.start)}</strong>
          </p>
          <p>Vale até {formatDate(cycle.current.end)}.</p>
        </div>
      )}
      <Interpretation
        opening={ARCANA[reduction.arcanum][kind]}
        reading={READINGS[kind][reduction.arcanum]}
        collapsible
      />
      {cycle && (
        <Together personal={personalArcanum(birth).arcanum} annual={reduction.arcanum} />
      )}
      <Sum reduction={reduction} />
      {cycle && next && (
        <section className={styles.next}>
          <Image
            src={cardImage(cycle.next.arcanum)}
            alt=""
            width={960}
            height={1655}
            sizes="6rem"
          />
          <div>
            <h3>Próximo arcano</h3>
            <p className={styles.nextName}>
              {next.name} ({next.numeral})
            </p>
            <p>{next.keywords}</p>
            <p>Começa em {formatDate(cycle.next.start)}.</p>
          </div>
        </section>
      )}
      {cycle && <Timeline birth={birth} currentYear={cycle.current.start.year} />}
      <section className={styles.other}>
        <h3>{other.title}</h3>
        <p>{other.text}</p>
        <Link href={other.href} className={`${styles.action} ${styles.primary}`}>
          {other.action}
        </Link>
      </section>
    </Plate>
  );
}
