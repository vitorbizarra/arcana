"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ARCANA, cardImage } from "@/lib/arcana";
import {
  annualCycle,
  currentCycle,
  formatDate,
  personalArcanum,
  type AnnualCycle,
  type CivilDate,
  type Reduction,
} from "@/lib/calc";
import { spinWheel } from "@/lib/motion";
import { forgetBirth, rememberBirth, useRememberedBirth } from "@/lib/remembered";
import { ANNUAL } from "@/lib/readings/annual";
import { excerptsOf } from "@/lib/readings/excerpts";
import { PERSONAL } from "@/lib/readings/personal";
import {
  BirthDateFields,
  EMPTY_DATE,
  focusField,
  readBirthDate,
  today,
  type DateValues,
} from "./BirthDateFields";
import { Hero } from "./Hero";
import { Interpretation } from "./Interpretation";
import { backToForm, Plate, Spread, Stage, Sum } from "./Reading";
import { Together } from "./Together";
import { Timeline } from "./Timeline";
import styles from "./Calculator.module.css";

type Kind = "personal" | "annual";

const READINGS = { personal: PERSONAL, annual: ANNUAL };

type Result = {
  birth: CivilDate;
  reduction: Reduction;
  cycle?: { current: AnnualCycle; next: AnnualCycle };
};

export function Calculator({ kind, title, lede }: { kind: Kind; title: string; lede: string }) {
  const remembered = useRememberedBirth();
  // Enquanto a pessoa não mexe, valem a data guardada e a escolha de guardá-la.
  const [edited, setEdited] = useState<DateValues | null>(null);
  const [choice, setChoice] = useState<boolean | null>(null);
  const values = edited ?? remembered ?? EMPTY_DATE;
  const remember = choice ?? remembered !== null;
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { date: birth, error, field } = readBirthDate(values);
    if (!birth) {
      setError(error);
      focusField(event.currentTarget, "nascimento", field);
      return;
    }
    if (remember) rememberBirth(values);
    if (kind === "personal") {
      setResult({ birth, reduction: personalArcanum(birth) });
      return;
    }
    spinWheel();
    const current = currentCycle(birth, today());
    const next = annualCycle(birth, current.start.year + 1);
    setResult({ birth, reduction: current, cycle: { current, next } });
  }

  if (result) {
    return (
      <Spread label={`Arcano de quem nasceu em ${formatDate(result.birth)}`}>
        <Stage arcanum={result.reduction.arcanum} />
        <Reading
          kind={kind}
          title={title}
          result={result}
          onReset={() => backToForm(() => setResult(null))}
        />
      </Spread>
    );
  }

  return (
    <Hero title={title} lede={lede}>
      <form className={styles.form} onSubmit={submit} noValidate>
        <BirthDateFields
          name="nascimento"
          legend="Data de nascimento"
          values={values}
          error={error}
          autoComplete
          onChange={(next) => {
            setEdited(next);
            setError("");
          }}
        />
        <label className={styles.remember}>
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => {
              setChoice(event.target.checked);
              if (event.target.checked) return;
              // A data some do aparelho na hora, mas continua no formulário.
              setEdited(values);
              forgetBirth();
            }}
          />
          Lembrar minha data neste aparelho
        </label>
        <button type="submit">Revelar arcano</button>
      </form>
    </Hero>
  );
}

type ReadingProps = { kind: Kind; title: string; result: Result; onReset: () => void };

function Reading({ kind, title, result: { birth, reduction, cycle }, onReset }: ReadingProps) {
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
          <p>
            Leitura a partir de <strong>{formatDate(cycle.current.start)}</strong>
          </p>
          <p>Vale até {formatDate(cycle.current.end)}.</p>
        </div>
      )}
      <Interpretation
        opening={ARCANA[reduction.arcanum][kind]}
        reading={READINGS[kind][reduction.arcanum]}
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
    </Plate>
  );
}
