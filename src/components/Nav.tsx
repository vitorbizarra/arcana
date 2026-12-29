"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import styles from "./Nav.module.css";

const PAGES = [
  { href: "/", label: "Início" },
  { href: "/arcano-pessoal", label: "Arcano pessoal", short: "Pessoal" },
  { href: "/arcano-anual", label: "Arcano anual", short: "Anual" },
  { href: "/arcano-do-relacionamento", label: "Arcano do relacionamento", short: "Relacionamento" },
  { href: "/cor-da-virada", label: "Cor da virada" },
  { href: "/carta-do-dia", label: "Carta do dia" },
  { href: "/tiragem", label: "Tiragem" },
  { href: "/arcanos", label: "As cartas" },
] as const;

export type PageHref = (typeof PAGES)[number]["href"];

/** Abas no desktop; no celular, um botão que abre a gaveta lateral. */
export function Nav({ current }: { current?: PageHref }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const links = PAGES.map(({ href, label, ...page }) => (
    <Link
      key={href}
      href={href}
      transitionTypes={href === "/" ? ["home"] : undefined}
      aria-current={href === current ? "page" : undefined}
    >
      {"short" in page ? (
        <>
          <span className={styles.long}>{label}</span>
          <span className={styles.short}>{page.short}</span>
        </>
      ) : (
        label
      )}
    </Link>
  ));

  function closeFromOutsideOrLink(event: MouseEvent<HTMLDialogElement>) {
    const target = event.target as HTMLElement;
    // O fundo escurecido pertence ao próprio dialog; o conteúdo fica dentro do painel.
    if (target === event.currentTarget || target.closest("a")) drawer.current?.close();
  }

  return (
    <header className={styles.bar} style={{ viewTransitionName: "site-header" }}>
      <Link href="/" transitionTypes={["home"]} className={styles.brand} translate="no">
        Arcana
      </Link>
      <button
        type="button"
        className={styles.toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          drawer.current?.showModal();
          setOpen(true);
        }}
      >
        Menu
        <svg viewBox="0 0 24 18" width="24" height="18" aria-hidden="true">
          <path d="M1 2h22M1 9h22M1 16h22" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>

      <nav aria-label="Principal" className={styles.tabs}>
        {links}
      </nav>

      <dialog
        ref={drawer}
        className={styles.drawer}
        aria-label="Menu"
        onClick={closeFromOutsideOrLink}
        onClose={() => setOpen(false)}
      >
        <div className={styles.panel}>
          <div className={styles.top}>
            <span>Menu</span>
            <button type="button" className={styles.toggle} onClick={() => drawer.current?.close()}>
              Fechar
              <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
                <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </button>
          </div>
          <nav aria-label="Principal" className={styles.links}>
            {links}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
