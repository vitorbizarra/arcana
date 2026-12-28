import { ViewTransition, type ReactNode } from "react";
import { Nav, type PageHref } from "./Nav";
import { Scene, type SceneName } from "./Scene";
import styles from "./Shell.module.css";

type Props = {
  current: PageHref;
  scene: SceneName;
  method: ReactNode;
  children: ReactNode;
};

export function Shell({ current, scene, method, children }: Props) {
  return (
    <>
      {/* Sem elemento em volta: o React só anima a entrada de quem está no topo da página. */}
      <Scene name={scene} />
      <ViewTransition enter="content" exit="content" default="none">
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
      </ViewTransition>
    </>
  );
}
