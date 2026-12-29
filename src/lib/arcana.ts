export type Arcanum = {
  numeral: string;
  name: string;
  keywords: string;
  personal: string;
  annual: string;
  relationship: string;
};

/** Ordem Rider-Waite-Smith: a Força é VIII e a Justiça é XI. */
export const ARCANA: Arcanum[] = [
  {
    numeral: "0",
    name: "O Louco",
    keywords: "Começo, liberdade, confiança",
    personal:
      "Você aprende andando. O precipício está ali, mas a flor na mão também, e o impulso de partir costuma vencer. Sua força é recomeçar sem carregar muito peso; seu cuidado é olhar onde pisa e terminar parte do que começa.",
    annual:
      "Ano de partida. Algo pede um primeiro passo sem garantia de chegada. Leve pouco, aceite não saber e dê ouvidos ao cão que late quando a borda está perto.",
    relationship:
      "Vocês se encontram na aventura. Há leveza, curiosidade e vontade de inventar um jeito próprio de estar juntos. O cuidado é combinar o rumo de vez em quando, para que a liberdade de um não vire abandono para o outro.",
  },
  {
    numeral: "I",
    name: "O Mago",
    keywords: "Vontade, habilidade, iniciativa",
    personal:
      "Os quatro naipes já estão sobre a sua mesa. Você tem talento para juntar ideia e matéria e fazer as coisas existirem. Funciona melhor com foco; disperso, vira promessa e encenação.",
    annual:
      "Ano de fazer com o que já está à mão. Bom momento para lançar um projeto, vender uma ideia ou assumir a autoria de algo. Escolha uma direção e concentre nela.",
    relationship:
      "Juntos, vocês fazem acontecer. A conversa rende, as ideias saem do papel e cada um desperta talentos no outro. Usem essa habilidade com franqueza: encanto sem verdade cansa.",
  },
  {
    numeral: "II",
    name: "A Sacerdotisa",
    keywords: "Intuição, silêncio, mistério",
    personal:
      "Entre a coluna negra e a branca, você percebe o que não foi dito. Sua sabedoria vem de escutar e esperar. O desafio é confiar no que sente e compartilhar antes que o segredo vire distância.",
    annual:
      "Ano de recolhimento e escuta. Nem tudo estará revelado, e forçar respostas atrapalha. Estude, anote os sonhos e deixe as decisões amadurecerem.",
    relationship:
      "Uma ligação de entendimento silencioso. Vocês percebem um no outro o que ninguém mais vê. Para o mistério não virar distância, digam em voz alta o que parece óbvio.",
  },
  {
    numeral: "III",
    name: "A Imperatriz",
    keywords: "Criação, afeto, abundância",
    personal:
      "Onde você cuida, cresce. Há em você gosto pelo corpo, pela beleza e pelo que se cultiva com paciência. Lembre que o trigo também precisa de poda: nutrir não é fazer tudo por todos.",
    annual:
      "Ano fértil. Projetos, vínculos e ideias ganham corpo quando recebem tempo e carinho. Cuide da casa, do prazer e do que você quer ver florescer.",
    relationship:
      "Um vínculo que nutre. Há afeto, prazer e vontade de criar algo juntos, seja uma casa, um projeto ou uma família. Cuidem para que os dois recebam, e não só um dos lados ofereça.",
  },
  {
    numeral: "IV",
    name: "O Imperador",
    keywords: "Estrutura, autoridade, limite",
    personal:
      "Você constrói chão firme. Organiza, protege e assume a responsabilidade quando ninguém mais assume. O trono é de pedra: cuide para que a firmeza não endureça em controle.",
    annual:
      "Ano de pôr ordem. Finanças, rotina e limites pedem regras claras. O que for bem estruturado agora sustenta os próximos ciclos.",
    relationship:
      "Uma relação que constrói. Compromisso, proteção e planos de longo prazo dão segurança a vocês. Dividam as decisões: a casa firme precisa de duas chaves.",
  },
  {
    numeral: "V",
    name: "O Hierofante",
    keywords: "Tradição, ensino, sentido",
    personal:
      "Você procura sentido e gosta de transmiti-lo. Aprende com mestres, tradições e grupos, e acaba ensinando também. A tarefa é distinguir a fé viva do hábito que só se repete.",
    annual:
      "Ano de aprender com quem já trilhou o caminho. Cursos, mentorias, rituais e compromissos formais ganham importância. Reveja quais valores ainda são seus.",
    relationship:
      "Vocês se unem por valores. Aprendem um com o outro e gostam de rituais, acordos e tradições. Revejam as regras de tempos em tempos e fiquem com as que ainda fazem sentido para ambos.",
  },
  {
    numeral: "VI",
    name: "Os Enamorados",
    keywords: "Escolha, união, verdade",
    personal:
      "Sua vida se define nas escolhas feitas de coração. Você se conhece por meio dos encontros e busca acordo entre desejo e valores. Escolher também é renunciar, e adiar já é uma resposta.",
    annual:
      "Ano de escolher. Relações se aprofundam ou se definem, e uma encruzilhada pede sinceridade. Decida pelo que combina com quem você é, não pelo que agrada.",
    relationship:
      "A carta do encontro. Existe atração e, sobretudo, escolha: estar juntos é uma decisão que se renova. Falem com sinceridade sobre desejos e valores, porque é ali que o vínculo se fortalece.",
  },
  {
    numeral: "VII",
    name: "O Carro",
    keywords: "Direção, conquista, domínio",
    personal:
      "Duas esfinges, uma branca e outra preta, e nenhuma rédea: você avança pela força da vontade. Tem garra para vencer obstáculos quando sabe aonde vai. Sem destino, a pressa vira desgaste.",
    annual:
      "Ano de avançar. Mudanças, viagens e metas ganham velocidade. Alinhe as forças que puxam para lados opostos antes de acelerar.",
    relationship:
      "Vocês avançam como equipe. Metas em comum trazem energia e orgulho. Como as duas esfinges da carta, cada um puxa para um lado: combinem a direção antes de acelerar.",
  },
  {
    numeral: "VIII",
    name: "A Força",
    keywords: "Coragem, paciência, doçura",
    personal:
      "Você doma o leão com as mãos nuas. Sua coragem é mansa e vem de conhecer os próprios instintos em vez de negá-los. Cuide para não aguentar calado o que deveria ser dito.",
    annual:
      "Ano de firmeza gentil. Situações difíceis cedem à constância, não ao confronto. Cuide da energia do corpo e trate seus impulsos como aliados.",
    relationship:
      "Uma força mansa une vocês. A paciência e o carinho resolvem o que o confronto não resolveria. Não guardem incômodos em nome da calma: dizer com doçura também é coragem.",
  },
  {
    numeral: "IX",
    name: "O Eremita",
    keywords: "Busca, solitude, clareza",
    personal:
      "Você carrega a própria lanterna. Precisa de silêncio para enxergar, e sua experiência ilumina o caminho de quem vem atrás. Desça da montanha de vez em quando: a luz também serve para o encontro.",
    annual:
      "Ano de desacelerar e olhar para dentro. Menos compromissos, mais profundidade. É tempo de rever o percurso e concluir o que já cumpriu seu papel.",
    relationship:
      "Um vínculo profundo e tranquilo, que respeita o silêncio. Cada um precisa do próprio espaço e volta com mais a oferecer. Marquem o encontro no meio do caminho, para que a solitude não vire solidão.",
  },
  {
    numeral: "X",
    name: "A Roda da Fortuna",
    keywords: "Ciclos, virada, oportunidade",
    personal:
      "Sua vida se move em viradas. Você tem faro para o momento certo e capacidade de se adaptar quando tudo gira. A sabedoria está em achar o centro da roda, onde o movimento assusta menos.",
    annual:
      "Ano de virada. Acontecimentos fora do seu controle abrem portas e mudam posições. Mantenha a flexibilidade e aproveite quando a roda subir.",
    relationship:
      "Uma relação de ciclos e viradas. O acaso parece ter participado do encontro, e as fases mudam depressa. O que sustenta vocês é o centro da roda: aquilo que permanece quando tudo gira.",
  },
  {
    numeral: "XI",
    name: "A Justiça",
    keywords: "Equilíbrio, verdade, consequência",
    personal:
      "Você pesa antes de cortar. Tem senso de proporção e se incomoda com o que é injusto. A espada vale para os dois lados: aplique a si a mesma medida, sem mais rigor nem mais indulgência.",
    annual:
      "Ano de acertar contas. Contratos, documentos e decisões pedem honestidade. O que foi plantado mostra suas consequências, e ajustes feitos com clareza trazem alívio.",
    relationship:
      "Vocês buscam equilíbrio. Acordos claros e honestidade fazem o vínculo durar. Evitem contar pontos: justiça entre duas pessoas é cuidado mútuo, não um placar.",
  },
  {
    numeral: "XII",
    name: "O Enforcado",
    keywords: "Pausa, entrega, outro olhar",
    personal:
      "Você vê o mundo de um ângulo que os outros não veem. Há luz em torno da sua cabeça justamente quando para de se debater. Atenção à diferença entre entrega e sacrifício sem propósito.",
    annual:
      "Ano de suspensão. O que parece parado está mudando de perspectiva. Resista à pressa, solte o controle e pergunte o que essa espera quer mostrar.",
    relationship:
      "Uma relação que muda o olhar dos dois. Ela pede tempo, entrega e disposição para ver pelo ângulo do outro. Fiquem atentos para que ceder seja uma escolha de ambos, e não o sacrifício de um só.",
  },
  {
    numeral: "XIII",
    name: "A Morte",
    keywords: "Fim, transformação, renascimento",
    personal:
      "Você conhece os encerramentos e sabe renascer deles. Repare no sol entre as torres, ao fundo da carta: não se trata de morte física, mas de mudança profunda. Seu dom é soltar o que acabou.",
    annual:
      "Ano de transformação. Um ciclo se encerra e abre espaço para outro. A carta não anuncia morte física: ela pede desapego do que já não tem vida.",
    relationship:
      "Um encontro que transforma. Ninguém sai igual, e o vínculo se refaz a cada etapa. A carta não anuncia o fim da relação: ela pede que vocês soltem as versões antigas para que o novo caiba.",
  },
  {
    numeral: "XIV",
    name: "A Temperança",
    keywords: "Medida, cura, integração",
    personal:
      "Um pé na água, outro na terra. Você mistura contrários até encontrar a medida, e sua presença acalma. O cuidado é não diluir a própria vontade para manter a paz.",
    annual:
      "Ano de reequilíbrio. A saúde, os afetos e o trabalho pedem ritmo sustentável. Avance em pequenas doses e combine o que antes parecia incompatível.",
    relationship:
      "Vocês se misturam bem. Diferenças que pareciam opostas encontram medida e viram cura. Sigam em doses pequenas e não diluam a vontade própria só para manter a paz.",
  },
  {
    numeral: "XV",
    name: "O Diabo",
    keywords: "Desejo, apego, poder",
    personal:
      "Você tem magnetismo, ambição e apetite pela vida. As correntes da carta são largas o bastante para sair delas: seu trabalho é reconhecer os apegos e usar essa força com consciência.",
    annual:
      "Ano de encarar desejos e dependências. Dinheiro, paixão e poder ficam intensos. Olhe com franqueza para o que prende você; ver a corrente já começa a afrouxá-la.",
    relationship:
      "Magnetismo e intensidade. O desejo é forte e aproxima vocês com facilidade. Olhem com franqueza para ciúme, controle e dependência: o laço é bom quando os dois poderiam sair e escolhem ficar.",
  },
  {
    numeral: "XVI",
    name: "A Torre",
    keywords: "Ruptura, revelação, libertação",
    personal:
      "Você não convive bem com estruturas falsas. Crises revelam sua lucidez e sua capacidade de reconstruir sobre base verdadeira. Nem tudo precisa cair: às vezes basta abrir uma janela.",
    annual:
      "Ano de rupturas que esclarecem. O que estava mal apoiado pode ceder de repente. Não se agarre às pedras: o terreno limpo permite construir melhor.",
    relationship:
      "Uma relação que derruba fachadas. A verdade aparece depressa e pode abalar, mas também libertar. O que vocês reconstruírem com honestidade terá base mais firme. Respeito e segurança vêm sempre primeiro.",
  },
  {
    numeral: "XVII",
    name: "A Estrela",
    keywords: "Esperança, inspiração, renovação",
    personal:
      "Você devolve água à terra e ao lago. Sua autenticidade inspira, e sua esperança resiste mesmo depois da tempestade. Para o sonho não ficar no céu, dê a ele um passo por dia.",
    annual:
      "Ano de cura e horizonte aberto. A confiança volta aos poucos e a criatividade corre. Mostre-se sem armadura e cultive o que lhe dá esperança.",
    relationship:
      "Um vínculo que renova a esperança. Perto um do outro, vocês podem baixar a armadura e sonhar. Deem ao sonho um passo concreto por vez, para que ele também viva na terra.",
  },
  {
    numeral: "XVIII",
    name: "A Lua",
    keywords: "Sonho, sensibilidade, incerteza",
    personal:
      "Você caminha entre o cão e o lobo, com imaginação vasta e antenas sensíveis. Arte e sonho são sua língua. O desafio é distinguir intuição de medo quando a luz é pouca.",
    annual:
      "Ano de névoa e emoções profundas. As coisas podem não ser o que parecem, então verifique antes de concluir. Siga o caminho devagar e dê atenção aos sonhos.",
    relationship:
      "Uma ligação sensível e cheia de imaginação. Vocês sentem muito, inclusive o que não foi dito. Na dúvida, perguntem: o medo costuma desenhar sombras maiores do que as coisas.",
  },
  {
    numeral: "XIX",
    name: "O Sol",
    keywords: "Alegria, vitalidade, clareza",
    personal:
      "Você aquece o ambiente. Há em você franqueza de criança, vitalidade e gosto por celebrar. Brilhar não exige estar sempre bem: deixe que os outros conheçam também sua sombra.",
    annual:
      "Ano luminoso. Reconhecimento, saúde e encontros felizes ganham espaço, e o que estava confuso se esclarece. Apareça, comemore e divida a alegria.",
    relationship:
      "Alegria compartilhada. Há calor, brincadeira e orgulho de estar juntos. Deixem espaço também para os dias nublados: o sol de vocês não precisa brilhar o tempo todo.",
  },
  {
    numeral: "XX",
    name: "O Julgamento",
    keywords: "Chamado, despertar, perdão",
    personal:
      "Você escuta a trombeta. Sua vida tem momentos de despertar em que tudo o que passou ganha sentido. Responder ao chamado exige perdoar o passado e deixar o julgamento severo de lado.",
    annual:
      "Ano de despertar. Assuntos antigos voltam para serem resolvidos e uma vocação pode falar mais alto. Faça o balanço, perdoe e levante-se.",
    relationship:
      "Um encontro que desperta. Vocês se chamam para uma vida mais verdadeira e podem curar histórias antigas. Perdoem o que passou e troquem o julgamento pela escuta.",
  },
  {
    numeral: "XXI",
    name: "O Mundo",
    keywords: "Conclusão, plenitude, integração",
    personal:
      "Você dança dentro da guirlanda: busca inteireza e enxerga como as partes se conectam. Tem talento para concluir e circular por mundos diferentes. Lembre que todo fim de volta é também começo.",
    annual:
      "Ano de realização. Um longo percurso chega ao fim e pode ser celebrado. Viagens e horizontes amplos são favorecidos. Conclua bem antes de começar o próximo.",
    relationship:
      "Uma relação de plenitude. Vocês se completam sem se perder e ampliam o mundo um do outro. Celebrem cada etapa concluída e escolham juntos a próxima volta da dança.",
  },
];

/** Nome sem acentos nem espaços, ex.: "a-forca". */
export const arcanumSlug = (index: number) =>
  ARCANA[index].name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replaceAll(" ", "-");

export const arcanumPath = (index: number) => `/arcanos/${arcanumSlug(index)}`;

export const cardImage = (index: number) =>
  `/cards/${String(index).padStart(2, "0")}.jpg`;
