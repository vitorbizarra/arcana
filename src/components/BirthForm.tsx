"use client";

import { useState, type FormEvent } from "react";
import type { CivilDate } from "@/lib/calc";
import { forgetBirth, rememberBirth, useRememberedBirth } from "@/lib/remembered";
import {
  BirthDateFields,
  EMPTY_DATE,
  focusField,
  readBirthDate,
  type DateError,
  type DateValues,
} from "./BirthDateFields";
import styles from "./Calculator.module.css";

type Props = {
  submit: string;
  className?: string;
  onBirth: (birth: CivilDate) => void;
};

/** Data de quem está usando o site, com a opção de guardá-la no aparelho. */
export function BirthForm({ submit, className = "", onBirth }: Props) {
  const remembered = useRememberedBirth();
  // Enquanto a pessoa não mexe, valem a data guardada e a escolha de guardá-la.
  const [edited, setEdited] = useState<DateValues | null>(null);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [error, setError] = useState<DateError>();
  const values = edited ?? remembered ?? EMPTY_DATE;
  const remember = choice ?? remembered !== null;

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { date, error } = readBirthDate(values);
    if (!date) {
      setError(error);
      focusField(event.currentTarget, "nascimento", error.field);
      return;
    }
    if (remember) rememberBirth(values);
    onBirth(date);
  }

  return (
    <form className={`${styles.form} ${className}`} onSubmit={send} noValidate>
      <BirthDateFields
        name="nascimento"
        legend="Data de nascimento"
        values={values}
        error={error}
        autoComplete
        onChange={(next) => {
          setEdited(next);
          setError(undefined);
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
      <button type="submit">{submit}</button>
    </form>
  );
}
