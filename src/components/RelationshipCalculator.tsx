"use client";

import { useState, type FormEvent } from "react";
import { ARCANA } from "@/lib/arcana";
import { relationshipArcanum } from "@/lib/calc";
import { excerptsOf } from "@/lib/readings/excerpts";
import { RELATIONSHIP } from "@/lib/readings/relationship";
import { useSessionBirth } from "@/lib/sessionBirth";
import {
  BirthDateFields,
  EMPTY_DATE,
  focusField,
  readBirthDate,
  type DateError,
  type DateValues,
} from "./BirthDateFields";
import { Hero } from "./Hero";
import { Person } from "./Person";
import { Interpretation } from "./Interpretation";
import { backToForm, countOf, Plate, Spread, Stage, Sum } from "./Reading";
import styles from "./Calculator.module.css";

const PEOPLE = ["Primeira pessoa", "Segunda pessoa"];

type Result = ReturnType<typeof relationshipArcanum>;

export function RelationshipCalculator({ title, lede }: { title: string; lede: string }) {
  const birth = useSessionBirth();
  const [edited, setEdited] = useState<(DateValues | null)[]>([null, null]);
  // A data já informada em outra leitura entra como a da primeira pessoa.
  const known = birth && {
    day: String(birth.day).padStart(2, "0"),
    month: String(birth.month).padStart(2, "0"),
    year: String(birth.year),
  };
  const values = [edited[0] ?? known ?? EMPTY_DATE, edited[1] ?? EMPTY_DATE];
  const [errors, setErrors] = useState<(DateError | undefined)[]>([]);
  const [result, setResult] = useState<Result | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const [first, second] = values.map(readBirthDate);
    if (!first.date || !second.date) {
      setErrors([first.error, second.error]);
      const wrong = first.error ?? second.error;
      const name = first.error ? "pessoa-1" : "pessoa-2";
      if (wrong) focusField(event.currentTarget, name, wrong.field);
      return;
    }
    setResult(relationshipArcanum(first.date, second.date));
  }

  if (result) {
    return (
      <Spread label="Arcano do relacionamento" counting={countOf(result)}>
        <Stage arcanum={result.arcanum} counting={countOf(result)} />
        <Plate
          kind="relationship"
          title={title}
          arcanum={result.arcanum}
          excerpts={excerptsOf(RELATIONSHIP[result.arcanum])}
          onReset={() => backToForm(() => setResult(null))}
        >
          <Interpretation
            opening={ARCANA[result.arcanum].relationship}
            reading={RELATIONSHIP[result.arcanum]}
            collapsible
          />
          <Sum reduction={result} />
        </Plate>
        <div className={styles.pair}>
          {result.people.map((reduction, i) => (
            <Person key={PEOPLE[i]} label={PEOPLE[i]} reduction={reduction} />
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
            name={`pessoa-${i + 1}`}
            legend={`${person}: nascimento`}
            values={values[i]}
            error={errors[i]}
            onChange={(next) => {
              setEdited((all) => all.map((v, k) => (k === i ? next : v)));
              setErrors((all) => all.map((e, k) => (k === i ? undefined : e)));
            }}
          />
        ))}
        <button type="submit">Revelar arcano</button>
      </form>
    </Hero>
  );
}
