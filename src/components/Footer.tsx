import Link from "next/link";
import type { ReactNode } from "react";
import { AUTHOR_URL, LINKEDIN_URL, REPO_URL } from "@/lib/site";
import type { PageHref } from "./Nav";
import { ScenePause } from "./ScenePause";
import styles from "./Footer.module.css";

const GROUPS: { title: string; links: { href: PageHref; label: string }[] }[] = [
  {
    title: "Calcule",
    links: [
      { href: "/arcano-pessoal", label: "Arcano pessoal" },
      { href: "/arcano-anual", label: "Arcano anual" },
      { href: "/arcano-do-relacionamento", label: "Arcano do relacionamento" },
      { href: "/cor-da-virada", label: "Cor da virada" },
    ],
  },
  {
    title: "Descubra",
    links: [
      { href: "/carta-do-dia", label: "Carta do dia" },
      { href: "/tiragem", label: "Tiragem" },
      { href: "/arcanos", label: "As 22 cartas" },
    ],
  },
];

const SOCIAL = [
  {
    label: "GitHub",
    href: AUTHOR_URL,
    icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

/** Largura da borda da sombra em cada fase, da lua crescente à cheia: 1 é nova, -1 é cheia. */
const PHASES = [0.6, 0, -0.55];

/** Fases da lua dos dois lados de uma estrela, como friso. */
function Frieze() {
  return (
    <div className={styles.frieze}>
      <svg viewBox="-160 -20 320 40" aria-hidden="true">
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            {PHASES.map((edge, i) => (
              <g key={edge} transform={`translate(${-140 + i * 38} 0)`}>
                <circle r="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d={`M0-12A12 12 0 0 1 0 12A${Math.abs(edge) * 12} 12 0 0 ${edge > 0 ? 0 : 1} 0-12Z`}
                  fill="currentColor"
                />
              </g>
            ))}
          </g>
        ))}
        <path
          d="M0-19L3.5-6.5L11-11L6.5-3.5L19 0L6.5 3.5L11 11L3.5 6.5L0 19L-3.5 6.5L-11 11L-6.5 3.5L-19 0L-6.5-3.5L-11-11L-3.5-6.5Z"
          fill="var(--sun)"
        />
      </svg>
    </div>
  );
}

type Props = { current?: PageHref; title: string; method: ReactNode };

/** Explicação da página e, abaixo dela, o rodapé do site. */
export function Footer({ current, title, method }: Props) {
  return (
    <footer>
      <section className={styles.method}>
        <h2>{title}</h2>
        <div>{method}</div>
      </section>

      <div className={styles.end}>
        <Frieze />
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Link href="/" transitionTypes={["home"]} translate="no">
              Arcana
            </Link>
            <p>As cartas da sua data de nascimento.</p>
          </div>
          <nav className={styles.links} aria-label="Rodapé">
            {GROUPS.map(({ title: group, links }) => (
              <div key={group}>
                <h2>{group}</h2>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} aria-current={href === current ? "page" : undefined}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.base}>
          <div className={styles.credits}>
            <p>
              Cartas de Pamela Colman Smith, 1909, em domínio público. Reproduções do Wikimedia
              Commons.
            </p>
            <p>
              Feito por Vitor Bizarra. Veja o <a href={REPO_URL}>código do site</a>.
            </p>
          </div>
          <div className={styles.tools}>
            <ScenePause />
            <div>
              {SOCIAL.map(({ label, href, icon }) => (
                <a key={label} href={href} aria-label={`${label} de Vitor Bizarra`}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d={icon} fill="currentColor" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
