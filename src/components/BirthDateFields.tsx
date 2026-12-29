"use client";

import { useId, useRef } from "react";
import { compareDates, isValidDate, type CivilDate } from "@/lib/calc";
import styles from "./Calculator.module.css";

const FIELDS = [
  { name: "day", label: "Dia", size: 2, placeholder: "15", autoComplete: "bday-day" },
  { name: "month", label: "Mês", size: 2, placeholder: "08", autoComplete: "bday-month" },
  { name: "year", label: "Ano", size: 4, placeholder: "1990", autoComplete: "bday-year" },
] as const;

export type DateValues = Record<(typeof FIELDS)[number]["name"], string>;

export const EMPTY_DATE: DateValues = { day: "", month: "", year: "" };

export function today(): CivilDate {
  const now = new Date();
  return { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() };
}

type FieldName = keyof DateValues;

/** Primeiro campo que não pode estar certo. Em 31 de fevereiro, por exemplo, é o dia. */
function wrongField({ day, month, year }: CivilDate): FieldName {
  if (day < 1 || day > 31) return "day";
  if (month < 1 || month > 12) return "month";
  return year < 1900 ? "year" : "day";
}

/** Leva a pessoa ao campo que precisa de correção. */
export function focusField(form: HTMLFormElement, name: string, field: FieldName) {
  form.querySelector<HTMLInputElement>(`input[name="${name}-${field}"]`)?.focus();
}

export function readBirthDate(
  values: DateValues,
):
  | { date: CivilDate; error?: undefined; field?: undefined }
  | { date?: undefined; error: string; field: FieldName } {
  const date = {
    day: Number(values.day),
    month: Number(values.month),
    year: Number(values.year),
  };
  if (!isValidDate(date)) {
    return {
      field: wrongField(date),
      error:
        "Essa data não existe no calendário. Confira dia, mês e ano com quatro algarismos, a partir de 1900.",
    };
  }
  if (compareDates(date, today()) > 0) {
    return {
      field: "year",
      error: "Essa data ainda não chegou. Informe uma data de nascimento.",
    };
  }
  return { date };
}

type Props = {
  /** Começo do nome de cada campo. */
  name: string;
  legend: string;
  values: DateValues;
  error?: string;
  /** Só faz sentido para a data de quem está usando o site. */
  autoComplete?: boolean;
  onChange: (values: DateValues) => void;
};

export function BirthDateFields({ name: group, legend, values, error, autoComplete, onChange }: Props) {
  const errorId = useId();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function change(index: number, raw: string) {
    const { name, size } = FIELDS[index];
    const text = raw.replace(/\D/g, "").slice(0, size);
    onChange({ ...values, [name]: text });
    if (text.length === size && text.length > values[name].length) {
      inputs.current[index + 1]?.focus();
    }
  }

  return (
    <div>
      <fieldset className={styles.fields} aria-describedby={error ? errorId : undefined}>
        <legend>{legend}</legend>
        {FIELDS.map((field, i) => (
          <label key={field.name}>
            <span>{field.label}</span>
            <input
              ref={(el) => {
                inputs.current[i] = el;
              }}
              name={`${group}-${field.name}`}
              inputMode="numeric"
              autoComplete={autoComplete ? field.autoComplete : "off"}
              placeholder={field.placeholder}
              value={values[field.name]}
              aria-invalid={error ? true : undefined}
              onChange={(e) => change(i, e.target.value)}
            />
          </label>
        ))}
      </fieldset>
      <p id={errorId} role="alert" className={styles.error}>
        {error}
      </p>
    </div>
  );
}
