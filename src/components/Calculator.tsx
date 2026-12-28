"use client";

import { useState, type FormEvent } from "react";
import { ARCANA } from "@/lib/arcana";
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
import { BirthDateFields, EMPTY_DATE, readBirthDate, today } from "./BirthDateFields";
import { Hero } from "./Hero";
import { Card, Sum, Plate, Spread } from "./Reading";
import styles from "./Calculator.module.css";

type Kind = "personal" | "annual";

type Result = {
  id: number;
  birth: CivilDate;
  reduction: Reduction;
  cycle?: { current: AnnualCycle; next: AnnualCycle };
};

export function Calculator({ kind, title, lede }: { kind: Kind; title: string; lede: string }) {
  const [values, setValues] = useState(EMPTY_DATE);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    const { date: birth, error } = readBirthDate(values);
    if (!birth) {
      setError(error);
      return;
    }
    const id = (result?.id ?? 0) + 1;
    if (kind === "personal") {
      setResult({ id, birth, reduction: personalArcanum(birth) });
      return;
    }
    spinWheel();
    const current = currentCycle(birth, today());
    const next = annualCycle(birth, current.start.year + 1);
    setResult({ id, birth, reduction: current, cycle: { current, next } });
  }

  return (
    <>
      <Hero title={title} lede={lede}>
        <form className={styles.form} onSubmit={submit} noValidate>
          <BirthDateFields
            legend="Data de nascimento"
            values={values}
            error={error}
            autoComplete
            onChange={(next) => {
              setValues(next);
              setError("");
            }}
          />
          <button type="submit">Revelar arcano</button>
        </form>
      </Hero>

      {result && (
        <Spread key={result.id} label={`Arcano de quem nasceu em ${formatDate(result.birth)}`}>
          <Card arcanum={result.reduction.arcanum} shuffle />
          <Reading kind={kind} result={result} />
        </Spread>
      )}
    </>
  );
}

function Reading({ kind, result: { reduction, cycle } }: { kind: Kind; result: Result }) {
  const next = cycle && ARCANA[cycle.next.arcanum];
  return (
    <Plate kind={kind} arcanum={reduction.arcanum}>
      {cycle && (
        <div className={styles.period}>
          <p>
            Leitura a partir de <strong>{formatDate(cycle.current.start)}</strong>
          </p>
          <p>Vale até {formatDate(cycle.current.end)}.</p>
        </div>
      )}
      <p className={styles.text}>{ARCANA[reduction.arcanum][kind]}</p>
      <Sum reduction={reduction} />
      {cycle && next && (
        <p className={styles.next}>
          Em {formatDate(cycle.next.start)} começa o próximo ciclo, com {next.name} ({next.numeral}
          ).
        </p>
      )}
    </Plate>
  );
}
