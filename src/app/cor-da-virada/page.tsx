import { NewYearColor } from "@/components/NewYearColor";
import { Shell } from "@/components/Shell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Cor da virada: que cor usar no Ano-Novo",
  description:
    "Descubra a cor de roupa para a virada do ano pelo seu ano pessoal na numerologia. Informe a data de nascimento e veja as cores, o significado e como usar.",
  path: "/cor-da-virada",
  banner: { file: "robes.jpg", alt: "Três cartas com túnicas coloridas sob fogos de artifício." },
});

export default function NewYearColorPage() {
  return (
    <Shell
      current="/cor-da-virada"
      scene="wheel"
      methodTitle="Como a cor é escolhida"
      method={
        <>
          <p>
            Somamos os algarismos do dia e do mês do nascimento com os do ano que começa, até sobrar
            um número de 1 a 9. É o ano pessoal da numerologia, que vai de janeiro a dezembro. O
            arcano anual é outra conta e muda no aniversário.
          </p>
          <p>
            As cores de cada número seguem a{" "}
            <a href="https://www.personare.com.br/conteudo/cor-do-ano-pessoal-m191069">
              tabela do Personare
            </a>
            . Os tons próximos e os textos são nossos.
          </p>
        </>
      }
    >
      <NewYearColor />
    </Shell>
  );
}
