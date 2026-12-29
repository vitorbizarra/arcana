/** Cores da virada. O tom é o que aparece na carta e nas amostras. */
export const COLORS = {
  red: { name: "Vermelho", hex: "#d63a22" },
  orange: { name: "Laranja", hex: "#ee8629" },
  pink: { name: "Rosa", hex: "#ee9db0" },
  yellow: { name: "Amarelo", hex: "#f6dc50" },
  green: { name: "Verde", hex: "#5a9a58" },
  brown: { name: "Marrom", hex: "#8b5a37" },
  turquoise: { name: "Azul-turquesa", hex: "#3db4b4" },
  violet: { name: "Violeta", hex: "#8059a8" },
  indigo: { name: "Azul-índigo", hex: "#34488f" },
  gold: { name: "Dourado", hex: "#d4a02f" },
} as const;

export type ColorName = keyof typeof COLORS;

export type YearColors = {
  /** A primeira é a da roupa; as outras acompanham. */
  colors: readonly [ColorName, ...ColorName[]];
  /** Tons próximos, para quem não tem a cor exata. Não vêm da tabela. */
  shades: string;
  focus: string;
  text: string;
  tip: string;
};

/**
 * Cores de cada ano da numerologia, de 1 a 9, segundo a tabela do Personare.
 * Servem ao Ano Pessoal e ao Ano Universal, que dá a cor coletiva.
 */
export const YEAR_COLORS: Record<number, YearColors> = {
  1: {
    colors: ["red", "orange"],
    shades: "coral e vermelho-cereja",
    focus: "Coragem e novos começos",
    text: "Um ciclo de nove anos começa agora. O vermelho dá o impulso para o primeiro passo, e o laranja traz a alegria de tentar algo que você ainda não fez.",
    tip: "Escolha uma peça vermelha que chame atenção e deixe o laranja para um detalhe, como o esmalte ou um lenço.",
  },
  2: {
    colors: ["orange", "pink"],
    shades: "pêssego, coral e terracota",
    focus: "Parcerias e paciência",
    text: "O ano pede companhia e tempo para as coisas amadurecerem. O laranja aproxima as pessoas, e o rosa deixa a conversa mais afetuosa.",
    tip: "Vista o laranja no tom que mais combina com você e deixe o rosa para uma flor ou um acessório.",
  },
  3: {
    colors: ["yellow"],
    shades: "amarelo-manteiga e mostarda",
    focus: "Criatividade e expressão",
    text: "É um ano para falar, criar e aparecer. O amarelo tem a luz do sol e combina com quem quer mostrar uma ideia que estava guardada.",
    tip: "Se amarelo da cabeça aos pés for demais, use uma base branca e uma única peça bem viva.",
  },
  4: {
    colors: ["green", "brown"],
    shades: "verde-oliva e caramelo",
    focus: "Organização e estabilidade",
    text: "O ano favorece a construção paciente. O verde fala de saúde e equilíbrio, e o marrom lembra a terra firme onde tudo cria raiz.",
    tip: "Use verde na roupa e marrom no que sustenta o visual: cinto, sandália ou bolsa.",
  },
  5: {
    colors: ["turquoise", "violet"],
    shades: "azul-piscina e lilás",
    focus: "Mudanças e liberdade",
    text: "O ano traz movimento e convida você a mudar de ares. O azul-turquesa abre espaço, e o violeta ajuda a transformar o que ficou apertado.",
    tip: "Prefira tecidos leves, que acompanham o corpo. O violeta fica bem na maquiagem ou numa pedra.",
  },
  6: {
    colors: ["indigo", "pink"],
    shades: "azul-royal e rosa-chá",
    focus: "Família e afeto",
    text: "A casa e as pessoas queridas ficam no centro do ano. O azul-índigo traz serenidade para cuidar, e o rosa lembra que você também merece cuidado.",
    tip: "Combine a cor com alguém da família: um veste o índigo, o outro leva o rosa.",
  },
  7: {
    colors: ["violet"],
    shades: "lilás e roxo",
    focus: "Intuição e espiritualidade",
    text: "O ano é mais quieto e voltado para dentro. O violeta acompanha o estudo, a fé e a escuta daquilo que você já sabe sem saber explicar.",
    tip: "Um tecido fluido combina com o clima do ano. Se a noite pedir branco, leve o violeta numa peça que só você saiba que está ali.",
  },
  8: {
    colors: ["pink", "brown"],
    shades: "rosa-antigo e caramelo",
    focus: "Poder pessoal e sucesso",
    text: "É um ano de colher resultados e assumir seu lugar. O rosa mantém o coração por perto, e o marrom dá peso e firmeza às decisões.",
    tip: "Um rosa forte na roupa e o marrom em couro, madeira ou sementes formam um par elegante.",
  },
  9: {
    colors: ["gold", "green", "violet"],
    shades: "mostarda, verde-oliva e lilás",
    focus: "Sabedoria, desapego e fim de ciclo",
    text: "Um ciclo de nove anos se completa. O dourado celebra o que você aprendeu, o verde restaura as forças e o violeta ajuda a deixar ir.",
    tip: "Escolha uma das três para a roupa e leve as outras nos acessórios. O dourado brilha bem perto do rosto.",
  },
};

/** "laranja", "laranja e rosa" ou "dourado, verde e violeta". */
export function listColors(colors: readonly ColorName[]) {
  const names = colors.map((color) => COLORS[color].name.toLowerCase());
  const last = names.pop();
  return names.length ? `${names.join(", ")} e ${last}` : `${last}`;
}
