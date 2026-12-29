"use client";

import { useLayoutEffect } from "react";
import { pauseScene, useScenePaused } from "@/lib/scenePause";
import styles from "./Shell.module.css";

/** Para e retoma o movimento do cenário. A escolha vale para o site todo. */
export function ScenePause() {
  const paused = useScenePaused();

  // O cenário é desenhado no servidor; o estado chega a ele por um atributo no <html>.
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute("data-scene-paused", paused);
  }, [paused]);

  return (
    <button type="button" className={styles.pause} onClick={() => pauseScene(!paused)}>
      <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
        <path d={paused ? "M4 2l12 7-12 7z" : "M3 2h4v14H3zM11 2h4v14h-4z"} fill="currentColor" />
      </svg>
      {paused ? "Retomar animações" : "Pausar animações"}
    </button>
  );
}
