import { RelationshipCalculator } from "@/components/RelationshipCalculator";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/site";
import union from "@/scenes/union.jpg";

export const metadata = pageMetadata({
  title: "Arcano do relacionamento: calcule o de vocês",
  description:
    "Descubra a carta do tarot que nasce do encontro de duas pessoas. Informe as duas datas de nascimento e veja o arcano do casal, da amizade ou da família.",
  path: "/arcano-do-relacionamento",
});

export default function RelationshipPage() {
  return (
    <Shell
      current="/arcano-do-relacionamento"
      scene={union}
      method={
        <>
          <p>
            Calculamos o arcano pessoal de cada um e somamos os dois números. Se o total passar de
            22, somamos os algarismos. O 22 corresponde ao Louco, que na soma também vale 22.
          </p>
          <p>
            A ordem das pessoas não altera o resultado, e a carta vale para qualquer vínculo: casal,
            amizade, família ou parceria. Há escolas que calculam de outras formas.
          </p>
        </>
      }
    >
      <RelationshipCalculator
        title="Arcano do relacionamento"
        lede="A carta que nasce do encontro de duas pessoas."
      />
    </Shell>
  );
}
