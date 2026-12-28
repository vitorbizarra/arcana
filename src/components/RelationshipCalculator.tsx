"use client";

import { useState, type FormEvent } from "react";
import { ARCANA } from "@/lib/arcana";
import { relationshipArcanum } from "@/lib/calc";
import { BirthDateFields, EMPTY_DATE, readBirthDate } from "./BirthDateFields";
import { Hero } from "./Hero";
import { backToForm, Card, Plate, Spread, Stage, Sum } from "./Reading";
import styles from "./Calculator.module.css";

const PEOPLE = ["Primeira pessoa", "Segunda pessoa"];

type Result = ReturnType<typeof relationshipArcanum>;

export function RelationshipCalculator({ title, lede }: { title: string; lede: string }) {
  const [values, setValues] = useState([EMPTY_DATE, EMPTY_DATE]);
  const [errors, setErrors] = useState<(string | undefined)[]>([]);
  const [result, setResult] = useState<Result | null>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    const [first, second] = values.map(readBirthDate);
    if (!first.date || !second.date) {
      setErrors([first.error, second.error]);
      return;
    }
    setResult(relationshipArcanum(first.date, second.date));
  }

  if (result) {
    return (
      <Spread label="Arcano do relacionamento">
        <Stage arcanum={result.arcanum} />
        <Plate
          kind="relationship"
          title={title}
          arcanum={result.arcanum}
          onReset={() => backToForm(() => setResult(null))}
        >
          <p className={styles.text}>{ARCANA[result.arcanum].relationship}</p>
          <Sum reduction={result} />
        </Plate>
        <div className={styles.pair}>
          {result.people.map(({ arcanum }, i) => (
            <div key={PEOPLE[i]} className={styles.person}>
              <h3>{PEOPLE[i]}</h3>
              <Card arcanum={arcanum} />
              <p>
                {ARCANA[arcanum].name} ({ARCANA[arcanum].numeral})
              </p>
            </div>
          ))}
        </div>
      </Spread>
    );
  }

  return (
    <Hero title={title} lede={lede}>
      <form className={styles.form} onSubmit={submit} noValidate>
        {PEOPLE.map((person, i) => (
          <BirthDateFields
            key={person}
            legend={`${person}: nascimento`}
            values={values[i]}
            error={errors[i]}
            onChange={(next) => {
              setValues((all) => all.map((v, k) => (k === i ? next : v)));
              setErrors((all) => all.map((e, k) => (k === i ? undefined : e)));
            }}
          />
        ))}
        <button type="submit">Revelar arcano</button>
      </form>
    </Hero>
  );
}
