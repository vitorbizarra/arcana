import { Calculator } from "@/components/Calculator";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/site";
import garden from "@/scenes/garden.jpg";

export const metadata = pageMetadata({
  title: "Arcano pessoal: calcule pela data de nascimento",
  description:
    "Descubra seu arcano pessoal, a carta do tarot que acompanha você por toda a vida. Informe a data de nascimento e veja a carta, a conta e o significado.",
  path: "/arcano-pessoal",
});

export default function PersonalPage() {
  return (
    <Shell
      current="/arcano-pessoal"
      scene={garden}
      method={
        <p>
          Somamos todos os algarismos da data de nascimento e, se o total passar de 22, somamos de
          novo. O 22 corresponde ao Louco, a carta de número zero. Como a data não muda, o arcano
          pessoal é sempre o mesmo.
        </p>
      }
    >
      <Calculator
        kind="personal"
        title="Arcano pessoal"
        lede="A carta que acompanha você por toda a vida."
      />
    </Shell>
  );
}
