"use client";

import { useEffect, useRef, useState } from "react";
import { drawStory, shareStory, type ShareKind } from "@/lib/share";
import styles from "./Calculator.module.css";

const MESSAGES = {
  idle: "",
  busy: "Preparando a imagem...",
  ready: "Imagem pronta. Toque em Compartilhar de novo.",
  shared: "",
  saved: "Imagem salva nos seus downloads.",
  failed: "Não foi possível criar a imagem. Tente de novo.",
};

/** Espera a carta virar antes de desenhar, para não travar a animação. */
const PREPARE_DELAY = 2500;

export function ShareButton({ kind, arcanum }: { kind: ShareKind; arcanum: number }) {
  const [state, setState] = useState<keyof typeof MESSAGES>("idle");
  const [reason, setReason] = useState("");
  const story = useRef<Promise<File>>(undefined);

  // O navegador só abre o compartilhamento logo após o toque, então a imagem é feita antes.
  useEffect(() => {
    const timer = setTimeout(() => {
      story.current ??= drawStory(kind, arcanum);
      story.current.catch(() => {
        story.current = undefined;
      });
    }, PREPARE_DELAY);
    return () => clearTimeout(timer);
  }, [kind, arcanum]);

  async function share() {
    setState("busy");
    try {
      story.current ??= drawStory(kind, arcanum);
      setState(await shareStory(await story.current, kind, arcanum));
    } catch (error) {
      console.error(error);
      setReason(error instanceof Error ? `${error.name}: ${error.message}` : String(error));
      story.current = undefined;
      setState("failed");
    }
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
        {state === "failed" && ` (${reason})`}
      </p>
    </>
  );
}
