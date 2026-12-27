"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ARCANA, cardImage } from "@/lib/arcana";
import {
  annualCycle,
  compareDates,
  currentCycle,
  formatDate,
  isValidDate,
  personalArcanum,
  type AnnualCycle,
  type CivilDate,
  type Reduction,
} from "@/lib/calc";
import { CardBack } from "./CardBack";
import { Hero } from "./Hero";
import styles from "./Calculator.module.css";

type Kind = "personal" | "annual";

type Result = {
  id: number;
  birth: CivilDate;
  reduction: Reduction;
  cycle?: { current: AnnualCycle; next: AnnualCycle };
};

const FIELDS = [
  { name: "day", label: "Dia", size: 2, placeholder: "15", autoComplete: "bday-day" },
  { name: "month", label: "Mês", size: 2, placeholder: "08", autoComplete: "bday-month" },
  { name: "year", label: "Ano", size: 4, placeholder: "1990", autoComplete: "bday-year" },
] as const;

function today(): CivilDate {
  const now = new Date();
  return { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() };
}

export function Calculator({ kind, title, lede }: { kind: Kind; title: string; lede: string }) {
  const [values, setValues] = useState({ day: "", month: "", year: "" });
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLElement>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!result) return;
    resultRef.current?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView({ block: "start" });
  }, [result]);

  function change(index: number, raw: string) {
    const { name, size } = FIELDS[index];
    const text = raw.replace(/\D/g, "").slice(0, size);
    setValues((v) => ({ ...v, [name]: text }));
    setError("");
    if (text.length === size && text.length > values[name].length) {
      inputs.current[index + 1]?.focus();
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const birth = {
      day: Number(values.day),
      month: Number(values.month),
      year: Number(values.year),
    };
    const now = today();
    if (!isValidDate(birth)) {
      setError(
        "Essa data não existe no calendário. Confira dia, mês e ano com quatro algarismos, a partir de 1900.",
      );
      return;
    }
    if (compareDates(birth, now) > 0) {
      setError("Essa data ainda não chegou. Informe a sua data de nascimento.");
      return;
    }
    const id = (result?.id ?? 0) + 1;
    if (kind === "personal") {
      setResult({ id, birth, reduction: personalArcanum(birth) });
      return;
    }
    const current = currentCycle(birth, now);
    const next = annualCycle(birth, current.start.year + 1);
    setResult({ id, birth, reduction: current, cycle: { current, next } });
  }

  return (
    <>
      <Hero title={title} lede={lede}>
        <form className={styles.form} onSubmit={submit} noValidate>
          <fieldset className={styles.fields} aria-describedby={error ? "date-error" : undefined}>
            <legend>Data de nascimento</legend>
            {FIELDS.map((field, i) => (
              <label key={field.name} data-field={field.name}>
                <span>{field.label}</span>
                <input
                  ref={(el) => {
                    inputs.current[i] = el;
                  }}
                  inputMode="numeric"
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  aria-invalid={error ? true : undefined}
                  onChange={(e) => change(i, e.target.value)}
                />
              </label>
            ))}
          </fieldset>
          <button type="submit">Revelar arcano</button>
          <p id="date-error" role="alert" className={styles.error}>
            {error}
          </p>
        </form>
      </Hero>

      {result && (
        <section
          ref={resultRef}
          tabIndex={-1}
          className={styles.spread}
          aria-label={`Arcano de quem nasceu em ${formatDate(result.birth)}`}
        >
          <Card key={result.id} kind={kind} arcanum={result.reduction.arcanum} />
          <Reading kind={kind} result={result} />
        </section>
      )}
    </>
  );
}

function Card({ kind, arcanum }: { kind: Kind; arcanum: number }) {
  return (
    <div className={styles.card}>
      <div className={styles.back}>
        <CardBack id={`roses-${kind}`} />
      </div>
      <div className={styles.face}>
        <Image
          src={cardImage(arcanum)}
          alt={`Carta ${ARCANA[arcanum].name} do tarot Rider-Waite-Smith`}
          fill
          loading="eager"
          sizes="300px"
        />
      </div>
    </div>
  );
}

function Reading({ kind, result: { reduction, cycle } }: { kind: Kind; result: Result }) {
  const card = ARCANA[reduction.arcanum];
  const next = cycle && ARCANA[cycle.next.arcanum];
  return (
    <article className={styles.plate}>
      <p className={styles.numeral}>{card.numeral}</p>
      <h2>{card.name}.</h2>
      <p className={styles.keywords}>{card.keywords}</p>
      {cycle && (
        <div className={styles.period}>
          <p>
            Leitura a partir de <strong>{formatDate(cycle.current.start)}</strong>
          </p>
          <p>Vale até {formatDate(cycle.current.end)}.</p>
        </div>
      )}
      <p className={styles.text}>{card[kind]}</p>
      <p className={styles.math}>
        <span>A conta</span>
        {reduction.steps.map((step) => (
          <span key={step}>{step}</span>
        ))}
        {reduction.arcanum === 0 && <span>22 = O Louco (0)</span>}
      </p>
      {cycle && next && (
        <p className={styles.next}>
          Em {formatDate(cycle.next.start)} começa o próximo ciclo, com {next.name} ({next.numeral}
          ).
        </p>
      )}
    </article>
  );
}
