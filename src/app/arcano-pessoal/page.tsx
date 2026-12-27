import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { Shell } from "@/components/Shell";
import garden from "@/scenes/garden.jpg";

export const metadata: Metadata = {
  title: "Arcano pessoal",
  description:
    "Calcule seu arcano pessoal pela data de nascimento, com as cartas do tarot Rider-Waite.",
};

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
