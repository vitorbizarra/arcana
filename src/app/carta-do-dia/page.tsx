import { DailyCard } from "@/components/DailyCard";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Carta do dia: o arcano de hoje no tarot",
  description:
    "Veja a carta do tarot de hoje, com uma mensagem curta e uma sugestão prática. Todo dia sai um novo Arcano Maior.",
  path: "/carta-do-dia",
  banner: { file: "deck.jpg", alt: "As cartas A Estrela, O Sol e A Lua sobre uma paisagem." },
});

export default function DailyPage() {
  return (
    <Shell
      current="/carta-do-dia"
      scene="road"
      methodTitle="Como a carta é escolhida"
      method={
        <p>
          A carta do dia não depende da data de nascimento: ela é a mesma para todo mundo e muda à
          meia-noite. A cada 22 dias o baralho inteiro passa uma vez, sempre em nova ordem.
        </p>
      }
    >
      <DailyCard />
    </Shell>
  );
}
