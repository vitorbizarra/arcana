"use client";

import { CONTENT_ID, visibleById } from "@/lib/dom";
import styles from "./Shell.module.css";

export function SkipLink() {
  return (
    <a
      href={`#${CONTENT_ID}`}
      className={styles.skip}
      onClick={(event) => {
        event.preventDefault();
        visibleById(CONTENT_ID)?.focus();
      }}
    >
      Pular para o conteúdo
    </a>
  );
}
