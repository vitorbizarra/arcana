export type CivilDate = { day: number; month: number; year: number };

export type Reduction = {
  /** Número do arcano de 0 a 21. O 22 corresponde ao Louco (0). */
  arcanum: number;
  /** Cada linha da conta, ex.: ["1+5+0+8+1+9+9+0 = 33", "3+3 = 6"]. */
  steps: string[];
};

export type AnnualCycle = Reduction & { start: CivilDate; end: CivilDate };

const digitsOf = (text: string) => [...text].map(Number);
const pad = (n: number, size: number) => String(n).padStart(size, "0");

export function daysInMonth(month: number, year: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function isValidDate({ day, month, year }: CivilDate) {
  return (
    [day, month, year].every(Number.isInteger) &&
    year >= 1900 &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= daysInMonth(month, year)
  );
}

export function compareDates(a: CivilDate, b: CivilDate) {
  return a.year - b.year || a.month - b.month || a.day - b.day;
}

function sumStep(terms: number[]) {
  const total = terms.reduce((sum, term) => sum + term, 0);
  return { total, step: `${terms.join("+")} = ${total}` };
}

/** Soma os termos e, enquanto o total passar do limite, soma os algarismos dele. */
function reduceTo(limit: number, terms: number[]) {
  let { total, step } = sumStep(terms);
  const steps = [step];
  while (total > limit) {
    ({ total, step } = sumStep(digitsOf(String(total))));
    steps.push(step);
  }
  return { total, steps };
}

function reduceSum(terms: number[]): Reduction {
  const { total, steps } = reduceTo(22, terms);
  return { arcanum: total % 22, steps };
}

/** Soma os algarismos da data e reduz até chegar a no máximo 22. */
export function reduceDate({ day, month, year }: CivilDate): Reduction {
  return reduceSum(digitsOf(pad(day, 2) + pad(month, 2) + pad(year, 4)));
}

export const personalArcanum = reduceDate;

/** Soma os arcanos pessoais das duas pessoas. Na conta, o Louco vale 22. */
export function relationshipArcanum(first: CivilDate, second: CivilDate) {
  const people = [personalArcanum(first), personalArcanum(second)] as const;
  return { people, ...reduceSum(people.map(({ arcanum }) => arcanum || 22)) };
}

/** Aniversário no ano pedido. 29/02 passa a 01/03 em anos não bissextos. */
export function birthdayIn(birth: CivilDate, year: number): CivilDate {
  if (birth.day > daysInMonth(birth.month, year)) {
    return { day: 1, month: birth.month + 1, year };
  }
  return { day: birth.day, month: birth.month, year };
}

function previousDay({ day, month, year }: CivilDate): CivilDate {
  if (day > 1) return { day: day - 1, month, year };
  if (month > 1) {
    return { day: daysInMonth(month - 1, year), month: month - 1, year };
  }
  return { day: 31, month: 12, year: year - 1 };
}

/** Diz se hoje a pessoa faz aniversário e, com isso, muda de arcano anual. */
export const isBirthday = (birth: CivilDate, today: CivilDate) =>
  birth.year < today.year && compareDates(birthdayIn(birth, today.year), today) === 0;

/** Ciclo que começa no aniversário do ano pedido e termina na véspera do próximo. */
export function annualCycle(birth: CivilDate, startYear: number): AnnualCycle {
  return {
    // A conta usa sempre o dia e o mês de nascimento, inclusive para 29/02.
    ...reduceDate({ day: birth.day, month: birth.month, year: startYear }),
    start: birthdayIn(birth, startYear),
    end: previousDay(birthdayIn(birth, startYear + 1)),
  };
}

/** Ciclo em vigor hoje: o que começou no último aniversário. */
export function currentCycle(birth: CivilDate, today: CivilDate): AnnualCycle {
  const hadBirthday = compareDates(birthdayIn(birth, today.year), today) <= 0;
  return annualCycle(birth, hadBirthday ? today.year : today.year - 1);
}

export type NumerologyYear = {
  /** De 1 a 9. */
  number: number;
  steps: string[];
};

/** Ano Pessoal da numerologia: vale de janeiro a dezembro e sempre se reduz a um algarismo. */
export function personalYear({ day, month }: CivilDate, year: number): NumerologyYear {
  const { total, steps } = reduceTo(9, digitsOf(pad(day, 2) + pad(month, 2) + pad(year, 4)));
  return { number: total, steps };
}

/** Ano Universal: o número que vale para todo mundo. */
export function universalYear(year: number): NumerologyYear {
  const { total, steps } = reduceTo(9, digitsOf(pad(year, 4)));
  return { number: total, steps };
}

/** Ano da virada mais próxima: a que passou, até junho; a que vem, a partir de julho. */
export const newYearFor = ({ month, year }: CivilDate) => (month > 6 ? year + 1 : year);

const MONTHS = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

export const monthName = (month: number) => MONTHS[month - 1];

export function formatDate({ day, month, year }: CivilDate) {
  return `${day === 1 ? "1º" : day} de ${MONTHS[month - 1]} de ${year}`;
}
