import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { Shell } from "@/components/Shell";
import wheel from "@/scenes/wheel.jpg";

export const metadata: Metadata = {
  title: "Arcano anual",
  description:
    "Calcule seu arcano anual no tarot Rider-Waite e saiba a partir de que dia a leitura começa.",
};

export default function AnnualPage() {
  return (
    <Shell
      current="/arcano-anual"
      scene={wheel}
      method={
        <>
          <p>
            Somamos os algarismos do dia e do mês do nascimento com os do ano do seu último
            aniversário. Se o total passar de 22, somamos de novo. O 22 corresponde ao Louco, a
            carta de número zero.
          </p>
          <p>
            Por isso a leitura começa no dia do aniversário e não em 1º de janeiro. Quem nasceu em
            29 de fevereiro começa em 1º de março nos anos não bissextos.
          </p>
        </>
      }
    >
      <Calculator
        kind="annual"
        title="Arcano anual"
        lede="A carta do seu ano, de um aniversário ao outro."
      />
    </Shell>
  );
}
