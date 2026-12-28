import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Nav, type PageHref } from "./Nav";
import styles from "./Shell.module.css";

type Props = {
  current: PageHref;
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
        <Nav current={current} />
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
