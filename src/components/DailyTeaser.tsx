"use client";

import Image from "next/image";
import { ARCANA, cardImage } from "@/lib/arcana";
import { dailyArcanum } from "@/lib/daily";
import { DAILY } from "@/lib/readings/daily";
import { CardBack } from "./CardBack";
import { useToday } from "./useToday";

type Props = { cardClass: string; textClass: string };

/** Carta de hoje na página inicial. Fica de costas até o aparelho dizer a data. */
export function DailyTeaser({ cardClass, textClass }: Props) {
  const date = useToday();
  const arcanum = date && dailyArcanum(date);

  return (
    <>
      <div className={cardClass}>
        {arcanum === null ? (
          <CardBack id="teaser" />
        ) : (
          <Image src={cardImage(arcanum)} alt="" fill sizes="10rem" />
        )}
      </div>
      <div className={textClass}>
        <h2>Carta do dia</h2>
        {arcanum === null ? (
          <p>Uma carta nova a cada dia, com uma ideia para pôr em prática.</p>
        ) : (
          <>
            <h3>{ARCANA[arcanum].name}</h3>
            <p>{DAILY[arcanum].text}</p>
          </>
        )}
      </div>
    </>
  );
}
