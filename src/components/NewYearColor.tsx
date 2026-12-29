"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { formatDate, newYearFor, personalYear, universalYear, type CivilDate } from "@/lib/calc";
import { launchFireworks } from "@/lib/motion";
import { setSessionBirth, useSessionBirth } from "@/lib/sessionBirth";
import { newYearStory } from "@/lib/share";
import { COLORS, listColors, YEAR_COLORS } from "@/lib/yearColors";
import { today } from "./BirthDateFields";
import { BirthForm } from "./BirthForm";
import { Hero } from "./Hero";
import { backToForm, Spread, Sum, TurningCard } from "./Reading";
import { RobeCard } from "./RobeCard";
import { ShareButton } from "./ShareButton";
import calculator from "./Calculator.module.css";
import styles from "./NewYearColor.module.css";

const TITLE = "Cor da virada";

export function NewYearColor() {
  const birth = useSessionBirth();
  if (birth) return <Result key={formatDate(birth)} birth={birth} />;
  return (
    <Hero title={TITLE} lede="A cor de roupa do seu ano pessoal, para a noite de Réveillon.">
      <BirthForm
        submit="Revelar minha cor"
        onBirth={(date) => {
          launchFireworks();
          setSessionBirth(date);
        }}
      />
    </Hero>
  );
}

function Result({ birth }: { birth: CivilDate }) {
  const year = newYearFor(today());
  const { number, steps } = personalYear(birth, year);
  const { colors, shades, focus, text, tip } = YEAR_COLORS[number];
  const everyone = universalYear(year);
  // Quando a soma do ano passa pelo 11, parte da numerologia acrescenta o prata.
  const silver = everyone.steps.some((step) => step.endsWith("= 11"));
  const names = listColors(colors);
  const count = { steps, result: `Ano ${number}` };

  return (
    <Spread label={`Cor da virada de quem nasceu em ${formatDate(birth)}`} counting={count}>
      <div className={calculator.stage}>
        <TurningCard counting={count} shuffle burst>
          <RobeCard colors={colors} top={`Ano ${number}`} bottom={`${year}`} />
        </TurningCard>
        <p className={calculator.caption} aria-hidden="true">
          <span>Ano pessoal {number}</span>
          {COLORS[colors[0]].name}
        </p>
      </div>
      <article className={calculator.plate}>
        <h1>
          {TITLE} para {year}
        </h1>
        <p className={calculator.numeral}>Ano pessoal {number}</p>
        <h2>{names}</h2>
        <p className={calculator.keywords}>{focus}</p>
        <div className={calculator.share}>
          <ShareButton
            content={newYearStory(number, year)}
            excerpts={[
              { label: "Mensagem", text },
              { label: "Como usar", text: tip },
            ]}
          />
        </div>
        <ul className={styles.swatches}>
          {colors.map((color) => (
            <li key={color}>
              <span style={{ "--color": COLORS[color].hex } as CSSProperties} />
              {COLORS[color].name}
            </li>
          ))}
        </ul>
        <p className={styles.shades}>Também valem: {shades}.</p>
        <p className={calculator.text}>{text}</p>
        <section className={calculator.tip}>
          <h3>Como usar</h3>
          <p>{tip}</p>
        </section>
        <section className={calculator.together}>
          <h3>A cor de todo mundo em {year}</h3>
          <p>
            {year} é um ano universal {everyone.number}, ligado a{" "}
            {listColors(YEAR_COLORS[everyone.number].colors)}.{" "}
            {everyone.number === number
              ? "É o mesmo número do seu ano pessoal, então a sua cor e a coletiva coincidem."
              : "Dá para usar a cor coletiva na roupa e a sua nos acessórios, ou o contrário."}
          </p>
          <p>
            O branco segue como o clássico da noite e combina com qualquer cor.
            {silver &&
              ` Como a soma de ${year} passa pelo 11, há quem indique também o prata, ligado à intuição.`}
          </p>
        </section>
        <Sum reduction={{ steps }} />
        <section className={calculator.other}>
          <h3>E a carta do seu ano?</h3>
          <p>A mesma data mostra o arcano que acompanha você até o próximo aniversário.</p>
          <Link href="/arcano-anual" className={`${calculator.action} ${calculator.primary}`}>
            Ver meu arcano anual
          </Link>
        </section>
        <div className={calculator.actions}>
          <button
            type="button"
            className={calculator.action}
            onClick={() => backToForm(() => setSessionBirth(null))}
          >
            Calcular outra data
          </button>
        </div>
      </article>
    </Spread>
  );
}
