import { Shell } from "@/components/Shell";
import { ThreeCards } from "@/components/ThreeCards";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Tiragem de três cartas de tarot grátis",
  description:
    "Tire três cartas dos Arcanos Maiores: passado, presente e futuro, ou situação, obstáculo e conselho. Cada carta vem com um texto para a sua posição.",
  path: "/tiragem",
  banner: { file: "deck.jpg", alt: "As cartas A Estrela, O Sol e A Lua sobre uma paisagem." },
});

export default function DrawPage() {
  return (
    <Shell
      current="/tiragem"
      scene="road"
      method={
        <p>
          As três cartas são sorteadas entre os 22 Arcanos Maiores, sem repetição e sempre na posição
          normal. Elas não dependem da data de nascimento. Use a leitura para refletir: decisões de
          saúde, dinheiro ou justiça pedem um profissional.
        </p>
      }
    >
      <ThreeCards title="Três cartas" lede="Uma tiragem rápida para pensar numa questão." />
    </Shell>
  );
}
