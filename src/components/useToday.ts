import { useSyncExternalStore } from "react";
import type { CivilDate } from "@/lib/calc";
import { today } from "./BirthDateFields";

/** Quem deixa a página aberta vê o dia novo ao voltar para ela. */
function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

const read = () => {
  const { day, month, year } = today();
  return `${day}/${month}/${year}`;
};

/** Data do aparelho. No servidor é null: lá ainda não se sabe em que dia a pessoa está. */
export function useToday(): CivilDate | null {
  const date = useSyncExternalStore(subscribe, read, () => null);
  if (!date) return null;
  const [day, month, year] = date.split("/").map(Number);
  return { day, month, year };
}
