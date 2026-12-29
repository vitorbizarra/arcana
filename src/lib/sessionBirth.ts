import { useSyncExternalStore } from "react";
import type { CivilDate } from "./calc";

/**
 * Data usada nesta visita. Fica só na memória da página: passa de uma leitura para
 * outra, mas some ao recarregar e nunca vai para o endereço nem para o servidor.
 */
let birth: CivilDate | null = null;

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export function setSessionBirth(next: CivilDate | null) {
  birth = next;
  listeners.forEach((notify) => notify());
}

export const useSessionBirth = () =>
  useSyncExternalStore(
    subscribe,
    () => birth,
    () => null,
  );
