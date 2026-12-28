"use client";

import { useState } from "react";
import { shareStory, type ShareKind } from "@/lib/share";
import styles from "./Calculator.module.css";

const MESSAGES = {
  idle: "",
  busy: "Preparando a imagem...",
  shared: "",
  saved: "Imagem salva nos seus downloads.",
  failed: "Não foi possível criar a imagem. Tente de novo.",
};

export function ShareButton({ kind, arcanum }: { kind: ShareKind; arcanum: number }) {
  const [state, setState] = useState<keyof typeof MESSAGES>("idle");

  async function share() {
    setState("busy");
    setState(await shareStory(kind, arcanum).catch(() => "failed" as const));
  }

  return (
    <>
      <button
        type="button"
        className={`${styles.action} ${styles.primary}`}
        disabled={state === "busy"}
        onClick={share}
      >
        Compartilhar
      </button>
      <p className={styles.status} role="status">
        {MESSAGES[state]}
      </p>
    </>
  );
}
