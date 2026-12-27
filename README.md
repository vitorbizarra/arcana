# Arcana

Calculadora de arcano pessoal e arcano anual com as cartas do tarot Rider-Waite-Smith.

```bash
npm install
npm run dev    # http://localhost:3000
npm test       # testes do cálculo
npm run build
```

- `src/app`: páginas `/`, `/arcano-pessoal` e `/arcano-anual`
- `src/scenes`: cenários originais de cada página, desenhados por `scripts/scenes.mjs` (`npm run scenes`)
- `src/lib/calc.ts`: cálculo e datas de início e fim do ciclo anual
- `src/lib/arcana.ts`: nomes e textos dos 22 arcanos
- `public/cards`: ilustrações de Pamela Colman Smith (1909), domínio público, do Wikimedia Commons
