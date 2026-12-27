import assert from "node:assert/strict";
import { test } from "node:test";
import { annualCycle, currentCycle, formatDate, isValidDate, personalArcanum } from "./calc.ts";

const d = (day: number, month: number, year: number) => ({ day, month, year });

test("arcano pessoal soma os algarismos e reduz", () => {
  assert.deepEqual(personalArcanum(d(15, 8, 1990)), {
    arcanum: 6,
    steps: ["1+5+0+8+1+9+9+0 = 33", "3+3 = 6"],
  });
});

test("22 corresponde ao Louco e 21 não é reduzido", () => {
  assert.equal(personalArcanum(d(1, 1, 1983)).steps[0], "0+1+0+1+1+9+8+3 = 23");
  assert.equal(personalArcanum(d(1, 1, 1983)).arcanum, 5);
  assert.equal(personalArcanum(d(1, 1, 1982)).arcanum, 0);
  assert.equal(personalArcanum(d(1, 1, 1981)).arcanum, 21);
});

test("ciclo anual vira no dia do aniversário", () => {
  const birth = d(15, 8, 1990);
  assert.deepEqual(currentCycle(birth, d(14, 8, 2026)).start, d(15, 8, 2025));
  const cycle = currentCycle(birth, d(15, 8, 2026));
  assert.deepEqual(cycle.start, d(15, 8, 2026));
  assert.deepEqual(cycle.end, d(14, 8, 2027));
  assert.equal(cycle.arcanum, 6); // 1+5+0+8+2+0+2+6 = 24, 2+4 = 6
});

test("aniversário em 1º de janeiro termina em 31 de dezembro", () => {
  assert.deepEqual(annualCycle(d(1, 1, 2000), 2026).end, d(31, 12, 2026));
});

test("29 de fevereiro começa em 1º de março fora dos bissextos", () => {
  const birth = d(29, 2, 2000);
  assert.deepEqual(annualCycle(birth, 2026).start, d(1, 3, 2026));
  assert.deepEqual(annualCycle(birth, 2027).end, d(28, 2, 2028));
  assert.deepEqual(annualCycle(birth, 2028).start, d(29, 2, 2028));
  assert.equal(formatDate(d(1, 3, 2026)), "1º de março de 2026");
});

test("rejeita datas inexistentes", () => {
  assert.ok(!isValidDate(d(31, 4, 2000)));
  assert.ok(!isValidDate(d(29, 2, 2001)));
  assert.ok(!isValidDate(d(1, 13, 2000)));
  assert.ok(!isValidDate(d(NaN, 1, 2000)));
  assert.ok(isValidDate(d(29, 2, 2000)));
});

test("qualquer data gera um arcano entre 0 e 21", () => {
  for (let y = 1900; y <= 2100; y++)
    for (let m = 1; m <= 12; m++)
      for (let day = 1; day <= 31; day++) {
        const { arcanum } = personalArcanum(d(day, m, y));
        assert.ok(arcanum >= 0 && arcanum <= 21);
      }
});
