/** Âmbitos da vida em que a carta é lida, na ordem em que aparecem. */
export const AREAS = {
  love: "Relacionamentos",
  affection: "Afeto",
  work: "Trabalho",
  projects: "Trabalho e projetos",
  money: "Dinheiro",
  wellbeing: "Bem-estar",
  conflict: "Conflitos",
};

export type Area = keyof typeof AREAS;

/** Continua o texto de abertura, que fica em arcana.ts. */
export type Reading<A extends Area = never> = Record<A | "more" | "tip", string>;

export type SoloReading = Reading<"love" | "work" | "money" | "wellbeing">;
export type PairReading = Reading<"affection" | "projects" | "money" | "conflict">;
