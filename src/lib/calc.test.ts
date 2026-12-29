import assert from "node:assert/strict";
import { test } from "node:test";
import { dailyArcanum } from "./daily.ts";
import { drawQuery, parseDraw, shuffledDeck, SPREAD_IDS } from "./draw.ts";
import { hourOf } from "./hour.ts";
import { DRAW } from "./readings/draw.ts";
import { SYMBOLS } from "./symbols.ts";
import { meeting, themeOf } from "./together.ts";
import { DAILY } from "./readings/daily.ts";
import { ANNUAL } from "./readings/annual.ts";
import { PERSONAL } from "./readings/personal.ts";
import { RELATIONSHIP } from "./readings/relationship.ts";
import { ARCANA, arcanumSlug } from "./arcana.ts";
import { COLORS, YEAR_COLORS } from "./yearColors.ts";
import { annualCycle, currentCycle, formatDate, isBirthday, isValidDate, newYearFor, personalArcanum, personalYear, relationshipArcanum, universalYear } from "./calc.ts";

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

test("arcano do relacionamento soma os dois arcanos pessoais", () => {
  const lovers = d(15, 8, 1990); // 6
  const fool = d(1, 1, 1982); // 22
  const world = d(1, 1, 1981); // 21
  assert.deepEqual(relationshipArcanum(lovers, lovers).steps, ["6+6 = 12"]);
  assert.equal(relationshipArcanum(lovers, lovers).arcanum, 12);
  assert.deepEqual(relationshipArcanum(lovers, fool).steps, ["6+22 = 28", "2+8 = 10"]);
  assert.deepEqual(relationshipArcanum(fool, fool).steps, ["22+22 = 44", "4+4 = 8"]);
  assert.equal(relationshipArcanum(world, lovers).arcanum, relationshipArcanum(lovers, world).arcanum);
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

test("ano pessoal soma dia, mês e ano da virada até um algarismo", () => {
  assert.deepEqual(personalYear(d(15, 8, 1990), 2027), {
    number: 7,
    steps: ["1+5+0+8+2+0+2+7 = 25", "2+5 = 7"],
  });
  // 11 e 22 também se reduzem, ao contrário dos arcanos.
  assert.deepEqual(universalYear(2027), { number: 2, steps: ["2+0+2+7 = 11", "1+1 = 2"] });
  assert.equal(personalYear(d(29, 9, 1990), 2027).number, 4); // 31
  assert.equal(personalYear(d(1, 10, 1990), 2027).number, 4); // 13
});

test("a virada é a que vem no segundo semestre e a que passou no primeiro", () => {
  assert.equal(newYearFor(d(29, 12, 2026)), 2027);
  assert.equal(newYearFor(d(1, 1, 2027)), 2027);
  assert.equal(newYearFor(d(30, 6, 2027)), 2027);
  assert.equal(newYearFor(d(1, 7, 2027)), 2028);
});

test("todo ano pessoal, de 1 a 9, tem cores e textos", () => {
  for (let number = 1; number <= 9; number++) {
    const { colors, ...texts } = YEAR_COLORS[number];
    assert.ok(colors.length && colors.every((color) => COLORS[color]));
    assert.ok(Object.values(texts).every(Boolean));
  }
});

test("rejeita datas inexistentes", () => {
  assert.ok(!isValidDate(d(31, 4, 2000)));
  assert.ok(!isValidDate(d(29, 2, 2001)));
  assert.ok(!isValidDate(d(1, 13, 2000)));
  assert.ok(!isValidDate(d(NaN, 1, 2000)));
  assert.ok(isValidDate(d(29, 2, 2000)));
});

test("todo arcano tem leitura completa", () => {
  for (const readings of [PERSONAL, ANNUAL, RELATIONSHIP, DAILY, DRAW]) {
    assert.equal(readings.length, ARCANA.length);
    for (const reading of readings) assert.ok(Object.values(reading).every(Boolean));
  }
});

test("carta do dia passa pelo baralho todo e não se repete em dias seguidos", () => {
  const start = Date.UTC(2026, 0, 1) / 86_400_000;
  const first = start - (start % 22);
  const cards = Array.from({ length: 22 * 200 }, (_, i) => {
    const date = new Date((first + i) * 86_400_000);
    return dailyArcanum(d(date.getUTCDate(), date.getUTCMonth() + 1, date.getUTCFullYear()));
  });
  for (let i = 0; i < cards.length; i += 22) {
    assert.equal(new Set(cards.slice(i, i + 22)).size, 22);
  }
  assert.ok(cards.every((card, i) => card !== cards[i - 1]));
});

test("todo arcano tem símbolos dentro da carta e um tema", () => {
  assert.equal(SYMBOLS.length, ARCANA.length);
  for (const symbols of SYMBOLS) {
    assert.ok(symbols.length >= 3);
    for (const { x, y } of symbols) assert.ok(x > 5 && x < 95 && y > 3 && y < 92);
  }
  for (let a = 0; a < 22; a++) {
    assert.ok(themeOf(a), `arcano ${a} sem tema`);
    for (let b = 0; b < 22; b++) assert.ok(meeting(a, b).text);
  }
});

test("cada arcano tem um endereço próprio e sem acentos", () => {
  const slugs = ARCANA.map((_, index) => arcanumSlug(index));
  assert.equal(new Set(slugs).size, ARCANA.length);
  for (const slug of slugs) assert.match(slug, /^[a-z]+(-[a-z]+)*$/);
  assert.equal(slugs[8], "a-forca");
});

test("a tiragem vai para o endereço e volta igual", () => {
  for (const spread of SPREAD_IDS) {
    for (let i = 0; i < 200; i++) {
      const draw = { spread, cards: shuffledDeck().slice(0, 3) };
      assert.deepEqual(parseDraw(new URLSearchParams(drawQuery(draw))), draw);
    }
  }
});

test("o baralho embaralhado tem as 22 cartas, sem repetir", () => {
  assert.equal(new Set(shuffledDeck()).size, 22);
});

test("aniversário: no dia, e em 1º de março para quem nasceu em 29/02", () => {
  assert.ok(isBirthday(d(15, 8, 1990), d(15, 8, 2026)));
  assert.ok(!isBirthday(d(15, 8, 1990), d(16, 8, 2026)));
  assert.ok(!isBirthday(d(15, 8, 2026), d(15, 8, 2026)));
  assert.ok(isBirthday(d(29, 2, 2000), d(1, 3, 2026)));
  assert.ok(!isBirthday(d(29, 2, 2000), d(1, 3, 2028)));
});

test("a luz do cenário segue a hora do dia", () => {
  const lights = [0, 4, 5, 6, 7, 16, 17, 18, 19, 23].map(hourOf);
  assert.deepEqual(lights, [
    "night", "night", "dawn", "dawn", "day", "day", "dusk", "dusk", "night", "night",
  ]);
});

test("endereço de tiragem inválido é ignorado", () => {
  for (const query of [
    "",
    "tiragem=tempo",
    "cartas=1-2-3",
    "tiragem=outra&cartas=1-2-3",
    "tiragem=tempo&cartas=1-2",
    "tiragem=tempo&cartas=1-1-2",
    "tiragem=tempo&cartas=1-2-22",
    "tiragem=tempo&cartas=a-b-c",
  ]) {
    assert.equal(parseDraw(new URLSearchParams(query)), null, query);
  }
});

test("qualquer data gera um arcano entre 0 e 21", () => {
  for (let y = 1900; y <= 2100; y++)
    for (let m = 1; m <= 12; m++)
      for (let day = 1; day <= 31; day++) {
        const { arcanum } = personalArcanum(d(day, m, y));
        assert.ok(arcanum >= 0 && arcanum <= 21);
      }
});
