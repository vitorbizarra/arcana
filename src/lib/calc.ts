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

/** Soma os algarismos da data e reduz até chegar a no máximo 22. */
export function reduceDate({ day, month, year }: CivilDate): Reduction {
  const steps: string[] = [];
  let text = pad(day, 2) + pad(month, 2) + pad(year, 4);
  let total: number;
  do {
    const digits = digitsOf(text);
    total = digits.reduce((sum, d) => sum + d, 0);
    steps.push(`${digits.join("+")} = ${total}`);
    text = String(total);
  } while (total > 22);
  return { arcanum: total % 22, steps };
}

export const personalArcanum = reduceDate;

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

const MONTHS = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

export function formatDate({ day, month, year }: CivilDate) {
  return `${day === 1 ? "1º" : day} de ${MONTHS[month - 1]} de ${year}`;
}
