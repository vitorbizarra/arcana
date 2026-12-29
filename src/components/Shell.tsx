import { ViewTransition, type ReactNode } from "react";
import { CONTENT_ID } from "@/lib/dom";
import { Footer } from "./Footer";
import { Nav, type PageHref } from "./Nav";
import { Scene, type SceneName } from "./Scene";
import { SkipLink } from "./SkipLink";
import styles from "./Shell.module.css";

type Props = {
  current?: PageHref;
  scene: SceneName;
  /** Título da explicação no rodapé. */
  methodTitle?: string;
  method: ReactNode;
  children: ReactNode;
};

export function Shell({
  current,
  scene,
  methodTitle = "Como o cálculo é feito",
  method,
  children,
}: Props) {
  return (
    <>
      {/* Sem elemento em volta: o React só anima a entrada de quem está no topo da página. */}
      <Scene name={scene} />
      <ViewTransition enter="content" exit="content" default="none">
        <div className={styles.content}>
          <SkipLink />
          <Nav current={current} />
          <main id={CONTENT_ID} tabIndex={-1} className={styles.main}>{children}</main>
          <Footer current={current} title={methodTitle} method={method} />
        </div>
      </ViewTransition>
    </>
  );
}
