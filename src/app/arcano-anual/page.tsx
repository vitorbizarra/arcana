import { Calculator } from "@/components/Calculator";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/site";
import wheel from "@/scenes/wheel.jpg";

export const metadata = pageMetadata({
  title: "Arcano anual: calcule o seu e veja quando começa",
  description:
    "Calcule o arcano que rege o seu ano no tarot e saiba o dia exato em que a leitura começa, até quando ela vale e qual será a sua próxima carta.",
  path: "/arcano-anual",
});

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
