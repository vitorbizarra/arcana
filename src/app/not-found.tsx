import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <Shell
      scene="road"
      method={
        <p>
          Os três arcanos partem da data de nascimento: somamos os algarismos e reduzimos até chegar
          a um dos 22 Arcanos Maiores.
        </p>
      }
    >
      <Hero title="Caminho sem carta" lede="Não encontramos a página que você procura.">
        <p>
          Volte ao <Link href="/">início</Link> ou veja <Link href="/arcanos">as 22 cartas</Link>.
        </p>
      </Hero>
    </Shell>
  );
}
