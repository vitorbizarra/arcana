import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Shell.module.css";

const PAGES = [
  { href: "/", label: "Início" },
  { href: "/arcano-pessoal", label: "Arcano pessoal" },
  { href: "/arcano-anual", label: "Arcano anual" },
] as const;

type Props = {
  current: (typeof PAGES)[number]["href"];
  /** Cenário original da página, gerado por scripts/scenes.mjs. */
  scene: StaticImageData;
  method: ReactNode;
  children: ReactNode;
};

export function Shell({ current, scene, method, children }: Props) {
  return (
    <div className={styles.page}>
      <div className={styles.scene}>
        <Image
          src={scene}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 960px) 100vw, 200vw"
        />
      </div>
      <div className={styles.content}>
        <nav aria-label="Principal" className={styles.nav}>
          {PAGES.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={href === current ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <main>{children}</main>
        <footer className={styles.method}>
          <h2>Como o cálculo é feito</h2>
          {method}
          <p className={styles.credit}>
            Cartas de Pamela Colman Smith, 1909, em domínio público. Reproduções do Wikimedia
            Commons.
          </p>
        </footer>
      </div>
    </div>
  );
}
