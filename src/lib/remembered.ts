import { useMemo, useSyncExternalStore } from "react";
import type { DateValues } from "@/components/BirthDateFields";

/** A data só existe no navegador da pessoa, e só se ela pedir. */
const KEY = "arcana:nascimento";

/** O navegador pode bloquear o armazenamento; sem ele, o site segue sem lembrar. */
function attempt<T>(action: () => T): T | null {
  try {
    return action();
  } catch {
    return null;
  }
}

export function rememberBirth({ day, month, year }: DateValues) {
  attempt(() => localStorage.setItem(KEY, `${day}/${month}/${year}`));
}

export function forgetBirth() {
  attempt(() => localStorage.removeItem(KEY));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

const read = () => attempt(() => localStorage.getItem(KEY));

export function useRememberedBirth(): DateValues | null {
  const saved = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => {
    const parts = saved?.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return parts ? { day: parts[1], month: parts[2], year: parts[3] } : null;
  }, [saved]);
}
