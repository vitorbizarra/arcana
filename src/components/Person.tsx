"use client";

import { useRef } from "react";
import { ARCANA } from "@/lib/arcana";
import type { Reduction } from "@/lib/calc";
import { PERSONAL } from "@/lib/readings/personal";
import { Interpretation } from "./Interpretation";
import { Card, Sum } from "./Reading";
import styles from "./Calculator.module.css";

/** Carta de uma pessoa do relacionamento. Abre a leitura do arcano pessoal dela. */
export function Person({ label, reduction }: { label: string; reduction: Reduction }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { name, numeral, keywords, personal } = ARCANA[reduction.arcanum];

  return (
    <>
      {/* O clique vale na área toda; pelo teclado, o caminho é o botão. */}
      <div className={styles.person} onClick={() => dialog.current?.showModal()}>
        <h3>{label}</h3>
        <Card arcanum={reduction.arcanum} />
        <p>
          {name} ({numeral})
        </p>
        <button type="button" aria-haspopup="dialog" aria-label={`Ler a carta: ${label}`}>
          Ler a carta
        </button>
      </div>

      <dialog
        ref={dialog}
        className={styles.details}
        aria-label={`Arcano pessoal: ${label}`}
        onClick={(event) => {
          // O fundo escurecido pertence ao próprio dialog; o conteúdo fica dentro dos blocos.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.detailsTop}>
          <span>{label}</span>
          <button type="button" onClick={() => dialog.current?.close()}>
            Fechar
            <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
              <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </button>
        </div>
        <div className={styles.detailsBody}>
          <Card arcanum={reduction.arcanum} />
          <div>
            <p className={styles.numeral}>{numeral}</p>
            <h2>{name}</h2>
            <p className={styles.keywords}>{keywords}</p>
            <Interpretation opening={personal} reading={PERSONAL[reduction.arcanum]} collapsible />
            <Sum reduction={reduction} />
          </div>
        </div>
      </dialog>
    </>
  );
}
