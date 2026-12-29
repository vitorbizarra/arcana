/**
 * Encontro do arcano pessoal com o anual. Em vez de um texto para cada um dos 484
 * pares, cada carta pertence a um tema e os textos falam do encontro dos temas.
 */
const THEMES = {
  impulse: [0, 1, 7, 19],
  depth: [2, 9, 12, 18],
  care: [3, 6, 14, 17],
  structure: [4, 5, 8, 11],
  change: [10, 13, 15, 16, 20, 21],
};

type Theme = keyof typeof THEMES;

export function themeOf(arcanum: number) {
  return (Object.keys(THEMES) as Theme[]).find((theme) => THEMES[theme].includes(arcanum))!;
}

type Meeting = { text: string; question: string };

/** Primeiro o tema da carta pessoal, depois o da carta do ano. */
const MEETINGS: Record<Theme, Record<Theme, Meeting>> = {
  impulse: {
    impulse: {
      text: "As duas cartas empurram para a frente. Este é um ano em que você se reconhece: há energia, iniciativa e vontade de aparecer. O risco é abrir caminhos demais. Escolha um e deixe os outros para depois.",
      question: "Qual projeto merece a maior parte da minha energia?",
    },
    depth: {
      text: "Você gosta de movimento, e o ano pede pausa. Pode parecer que tudo freou, mas o que amadurece agora dá rumo ao próximo impulso. Use a sua coragem para olhar para dentro.",
      question: "O que eu venho evitando ouvir por estar sempre em movimento?",
    },
    care: {
      text: "Sua iniciativa encontra um ano de vínculos e cultivo. Começar é fácil para você; a novidade está em ficar e regar. O que receber presença constante vai surpreender.",
      question: "Que relação ou projeto precisa mais de constância do que de novidade?",
    },
    structure: {
      text: "Seu fogo ganha uma lareira. O ano oferece método e limites, que podem irritar no começo e depois fazem render. Com um plano simples, sua energia vai mais longe.",
      question: "Que regra pequena deixaria minha vontade mais eficaz?",
    },
    change: {
      text: "Você se adapta depressa, e este ano vai pedir isso. As viradas encontram em você alguém que sabe improvisar. Só cuide para não chamar de liberdade a pressa de fugir do que dói.",
      question: "O que eu quero levar comigo nesta mudança?",
    },
  },
  depth: {
    impulse: {
      text: "Você costuma observar antes de agir, e o ano abre a porta e chama. Boa parte do que você pensou em silêncio está pronta para aparecer. Confie: a preparação já foi feita.",
      question: "O que eu já sei o bastante para começar?",
    },
    depth: {
      text: "Carta da vida e carta do ano falam baixo. É um tempo fértil para estudar, criar e se escutar, e um convite para não sumir. Combine com alguém de confiança um encontro regular.",
      question: "Com quem posso dividir o que estou descobrindo?",
    },
    care: {
      text: "Sua profundidade encontra companhia. O ano aproxima pessoas e pede que você mostre o que sente antes que adivinhem. Deixar-se cuidar também é um aprendizado.",
      question: "O que eu gostaria que alguém soubesse sobre mim?",
    },
    structure: {
      text: "O ano dá forma ao que em você é intuição. Horários, estudo e acordos por escrito ajudam as suas percepções a virar algo que se possa usar e mostrar.",
      question: "Que ideia minha merece sair do caderno e ganhar um prazo?",
    },
    change: {
      text: "Você sente as mudanças antes que cheguem. Neste ano elas chegam de fato, e sua calma por dentro é o melhor abrigo. Não tente entender tudo antes de aceitar que algo mudou.",
      question: "O que eu já pressentia e agora posso admitir?",
    },
  },
  care: {
    impulse: {
      text: "Você cuida bem dos outros, e o ano pergunta o que você quer para si. É hora de tomar a frente em um desejo próprio. Quem gosta de você vai se ajustar.",
      question: "Que vontade minha ficou para depois?",
    },
    depth: {
      text: "Depois de tanto oferecer, um tempo de recolhimento. O ano pede que você se escute com o carinho que dá aos outros. Menos encontros, mais verdadeiros, fazem bem.",
      question: "Do que eu preciso quando ninguém precisa de mim?",
    },
    care: {
      text: "As duas cartas se dão as mãos: afeto, beleza e conciliação estão em alta. É um ano para cultivar vínculos e criar. Lembre só de dizer não de vez em quando, para a fonte não secar.",
      question: "Onde estou dando mais do que tenho?",
    },
    structure: {
      text: "Seu carinho ganha contorno. O ano ensina que limite também é cuidado, e que acordos claros protegem as relações que importam para você.",
      question: "Que limite tornaria uma relação minha mais leve?",
    },
    change: {
      text: "Você preza a harmonia, e o ano mexe nas peças. Alguns vínculos se transformam, e isso não apaga o que foi vivido. Sua gentileza ajuda a atravessar, desde que inclua você.",
      question: "O que posso soltar com carinho?",
    },
  },
  structure: {
    impulse: {
      text: "Você constrói com cuidado, e o ano sopra vento novo. Permita-se testar antes de ter todas as garantias. Sua base é firme o bastante para aguentar uma aventura.",
      question: "Que risco pequeno eu posso correr com segurança?",
    },
    depth: {
      text: "Você tem o hábito de resolver, e o ano traz perguntas que não se resolvem com esforço. Solte um pouco o controle: algumas respostas só aparecem quando a agenda tem um vazio.",
      question: "O que eu estou tentando controlar e poderia apenas observar?",
    },
    care: {
      text: "A sua firmeza encontra um ano de ternura. O que você construiu pode virar casa, com gente, prazer e descanso dentro. Demonstre afeto também em palavras.",
      question: "Quem merece ouvir de mim um agradecimento?",
    },
    structure: {
      text: "Terreno conhecido: ordem, compromisso e resultado. O ano favorece decisões de longo prazo. Para a solidez não virar rigidez, reserve um espaço para o que não tem utilidade nenhuma.",
      question: "Que regra minha já cumpriu seu papel?",
    },
    change: {
      text: "O ano testa as estruturas que você ergueu. As que têm sentido vão ficar, e as outras pedem reforma. Ser flexível agora é a forma mais inteligente de ser firme.",
      question: "O que vale a pena reconstruir, e o que posso deixar cair?",
    },
  },
  change: {
    impulse: {
      text: "Você conhece viradas, e desta vez é você quem dá a partida. O ano favorece recomeços escolhidos, com alegria em vez de urgência. Aproveite para criar, e não só para reagir.",
      question: "O que eu começaria se nada estivesse em crise?",
    },
    depth: {
      text: "Depois de tanto movimento, o ano oferece uma margem. É tempo de entender o que as mudanças fizeram com você. Descansar entre dois ciclos também faz parte da travessia.",
      question: "Que mudança recente eu ainda não digeri?",
    },
    care: {
      text: "Sua intensidade encontra um ano de cura. Dá para se transformar sem ruptura, aos poucos e com boa companhia. Deixe que as coisas fiquem tranquilas sem desconfiar delas.",
      question: "Onde eu já posso baixar a guarda?",
    },
    structure: {
      text: "O ano lhe dá um chão. O que você aprendeu nas viradas pode virar base: uma rotina, um compromisso, uma reserva. A estabilidade não vai prender você, vai sustentar.",
      question: "Que conquista eu quero tornar duradoura?",
    },
    change: {
      text: "Dupla transformação: poucas pessoas atravessam isso tão bem quanto você. Ciclos se fecham e outros se abrem com força. Escolha duas ou três coisas que não vão mudar e segure-se nelas.",
      question: "O que permanece em mim quando tudo muda?",
    },
  },
};

const SAME: Meeting = {
  text: "A carta do ano é a mesma da sua vida. Quando isso acontece, tudo o que ela representa fica mais nítido, nas qualidades e nos exageros. É um ano para se reconhecer e escolher de novo quem você quer ser.",
  question: "Que parte de mim quer crescer, e que parte já cresceu demais?",
};

export function meeting(personal: number, annual: number): Meeting {
  return personal === annual ? SAME : MEETINGS[themeOf(personal)][themeOf(annual)];
}
