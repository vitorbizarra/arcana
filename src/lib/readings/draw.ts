/** O que a carta diz em cada posição da tiragem de três cartas. */
export type DrawReading = {
  past: string;
  present: string;
  future: string;
  obstacle: string;
  advice: string;
};

/** Na mesma ordem de ARCANA. */
export const DRAW: DrawReading[] = [
  // O Louco
  {
    past: "Tudo começou com um salto, dado sem muita certeza. A coragem de partir ainda faz parte desta história.",
    present: "Você está na borda de algo novo. Há entusiasmo, falta de garantias e uma vontade grande de ir.",
    future: "Um começo se aproxima, e ele pede bagagem leve. Haverá espaço para experimentar.",
    obstacle: "A pressa de partir, ou o medo dela, atrapalha você. Falta olhar o terreno.",
    advice: "Dê um passo pequeno e reversível. Você aprende mais andando do que planejando.",
  },
  // O Mago
  {
    past: "Você teve iniciativa e usou bem o que havia à mão. Uma habilidade sua abriu este caminho.",
    present: "Os recursos já estão com você. A situação depende mais de foco do que de ajuda externa.",
    future: "Uma chance de mostrar do que você é capaz. Suas palavras vão ter peso.",
    obstacle: "Dispersão, promessas demais ou alguém que fala melhor do que faz.",
    advice: "Escolha uma ferramenta e uma tarefa, e termine o que começar.",
  },
  // A Sacerdotisa
  {
    past: "Algo ficou sem ser dito. Você percebeu mais do que contou.",
    present: "Ainda faltam informações. O que você sente a respeito merece crédito.",
    future: "Um segredo ou uma compreensão vem à tona, no tempo dele.",
    obstacle: "O silêncio. Alguém espera ser adivinhado, e talvez seja você.",
    advice: "Espere um pouco, escute e confie na primeira impressão que não vai embora.",
  },
  // A Imperatriz
  {
    past: "Houve cuidado e fartura, e muito cresceu a partir daí. Alguém nutriu você, ou foi nutrido.",
    present: "Algo está em gestação. Precisa de tempo, conforto e atenção regular.",
    future: "Vem uma fase fértil, com afeto, criação e resultados que se podem tocar.",
    obstacle: "Cuidado em excesso, que sufoca, ou dificuldade de receber.",
    advice: "Regue com regularidade e não arranque a planta para ver se a raiz cresceu.",
  },
  // O Imperador
  {
    past: "Regras firmes ou uma figura de autoridade marcaram esta história.",
    present: "A situação pede ordem, limites e alguém que assuma a responsabilidade.",
    future: "As coisas ganham estabilidade. Um plano bem feito começa a se sustentar.",
    obstacle: "Rigidez e vontade de controlar, sua ou de outra pessoa.",
    advice: "Defina o que é negociável e o que não é, e comunique com calma.",
  },
  // O Hierofante
  {
    past: "Tradições, família ou um mestre ensinaram a você um modo de agir.",
    present: "Você está diante de uma regra ou de um compromisso. Vale saber por que ele existe.",
    future: "Um aprendizado, um conselho ou um acordo formal entra em cena.",
    obstacle: "Fazer do mesmo jeito só porque sempre foi assim.",
    advice: "Procure quem já passou por isso e adapte o conselho à sua realidade.",
  },
  // Os Enamorados
  {
    past: "Uma escolha feita com o coração trouxe você até aqui.",
    present: "Há uma decisão no centro de tudo, e ela envolve os seus valores.",
    future: "Um encontro ou uma definição se aproxima. Você vai precisar dizer sim ou não.",
    obstacle: "Indecisão, ou o desejo de agradar a dois lados ao mesmo tempo.",
    advice: "Escolha o que combina com quem você é, e aceite o que fica de fora.",
  },
  // O Carro
  {
    past: "Você avançou com determinação e deixou um lugar conhecido.",
    present: "Existe impulso, com forças que puxam para lados diferentes.",
    future: "Vem movimento: uma viagem, um avanço, uma vitória por esforço próprio.",
    obstacle: "Pressa sem direção, ou uma disputa em que ninguém quer ceder.",
    advice: "Decida o destino, alinhe quem vai junto e só então acelere.",
  },
  // A Força
  {
    past: "Você suportou uma fase difícil com paciência e aprendeu a conhecer os próprios limites.",
    present: "Emoções fortes pedem firmeza gentil. O confronto direto não ajuda agora.",
    future: "Você vai lidar com o que hoje parece grande demais, e sem levantar a voz.",
    obstacle: "Raiva guardada, cansaço ou a ideia de que você precisa aguentar tudo.",
    advice: "Fale com doçura e sem recuar. A constância vai resolver.",
  },
  // O Eremita
  {
    past: "Um período de afastamento lhe ensinou coisas que ninguém poderia contar.",
    present: "Você precisa de distância para enxergar. A pressa dos outros não é sua.",
    future: "A clareza chega aos poucos, talvez com a ajuda de alguém mais experiente.",
    obstacle: "Isolamento, ou a crença de que ninguém entenderia.",
    advice: "Recolha-se por um tempo definido e depois conte o que descobriu.",
  },
  // A Roda da Fortuna
  {
    past: "Uma virada fora do seu controle mudou a posição das peças.",
    present: "A situação está girando. O que vale hoje pode não valer no mês que vem.",
    future: "Uma mudança de sorte ou de fase abre uma oportunidade com prazo curto.",
    obstacle: "O mesmo padrão que volta, com nomes diferentes.",
    advice: "Não lute contra o giro. Prepare-se para aproveitar quando ele favorecer você.",
  },
  // A Justiça
  {
    past: "Uma decisão antiga teve consequências, e elas ainda contam.",
    present: "É hora de olhar os fatos, pesar os lados e ser honesto com a própria parte.",
    future: "Uma resposta justa chega: um acordo, um documento, um acerto.",
    obstacle: "Um desequilíbrio que ninguém quer nomear, ou uma cobrança dura demais.",
    advice: "Ponha tudo às claras e decida como gostaria que decidissem com você.",
  },
  // O Enforcado
  {
    past: "Houve uma espera ou um sacrifício que mudou o seu modo de ver.",
    present: "Nada anda, e a pausa tem o que ensinar. Insistir só cansa.",
    future: "Você vai enxergar a questão de um ângulo que hoje não imagina.",
    obstacle: "Ficar parado por hábito, ou ceder sempre no lugar do outro.",
    advice: "Pare de empurrar e inverta a pergunta. A saída talvez esteja ao contrário.",
  },
  // A Morte
  {
    past: "Algo terminou de verdade, e você já não é a mesma pessoa de antes.",
    present: "Um ciclo está se fechando. A carta fala de transformação, e não de morte física.",
    future: "Um fim necessário abre espaço. O que vem depois ainda não tem forma.",
    obstacle: "O apego ao que já não tem vida.",
    advice: "Despeça-se com respeito e deixe o lugar vazio por um tempo.",
  },
  // A Temperança
  {
    past: "Você encontrou um equilíbrio, ou aprendeu com a falta dele.",
    present: "É tempo de conciliar e ajustar. As mudanças pequenas funcionam melhor.",
    future: "A calma volta, e coisas que pareciam opostas aprendem a conviver.",
    obstacle: "Os extremos, ou a vontade de agradar que dilui a sua posição.",
    advice: "Vá em doses pequenas e regulares. Paciência é parte do remédio.",
  },
  // O Diabo
  {
    past: "Um desejo forte ou uma dependência conduziu parte desta história.",
    present: "Algo prende e atrai ao mesmo tempo. Vale perguntar o que você ganha com isso.",
    future: "Uma tentação vai testar os seus limites, e você pode escolher com consciência.",
    obstacle: "Apego, ciúme, dinheiro ou poder no lugar da conversa franca.",
    advice: "Dê nome ao que prende você. A corrente é mais larga do que parece.",
  },
  // A Torre
  {
    past: "Uma ruptura derrubou certezas e mostrou o que era só fachada.",
    present: "A verdade está aparecendo, e é desconfortável. Cuide do essencial.",
    future: "Uma revelação pode mudar os planos. Ela também liberta.",
    obstacle: "Gastar energia para manter de pé o que já rachou.",
    advice: "Deixe cair o que precisa cair e proteja as pessoas, não as aparências.",
  },
  // A Estrela
  {
    past: "Depois de uma fase dura, você recuperou a esperança.",
    present: "Há cura em andamento. Você pode ser quem é, sem armadura.",
    future: "O horizonte se abre. A confiança cresce e a inspiração volta.",
    obstacle: "Um ideal tão alto que nenhum passo parece suficiente.",
    advice: "Mantenha a esperança e dê a ela uma tarefa concreta para hoje.",
  },
  // A Lua
  {
    past: "Dúvidas, medos ou um mal-entendido deixaram esta história nebulosa.",
    present: "Nem tudo é o que parece. A sua sensibilidade está alta, e a ansiedade também.",
    future: "O caminho segue por um trecho de pouca luz. Vai clarear, mas devagar.",
    obstacle: "O medo, que completa com imaginação o que falta de informação.",
    advice: "Pergunte, confirme e adie o que puder até enxergar melhor.",
  },
  // O Sol
  {
    past: "Houve alegria e clareza, e essa lembrança ainda aquece.",
    present: "As coisas estão mais simples do que parecem. A franqueza ajuda.",
    future: "Vem uma fase luminosa, com bons encontros e reconhecimento.",
    obstacle: "Otimismo que esconde um problema, ou necessidade de parecer sempre bem.",
    advice: "Seja transparente, comemore o que deu certo e divida o crédito.",
  },
  // O Julgamento
  {
    past: "Um assunto antigo ficou em aberto e continua chamando.",
    present: "É momento de balanço. Você já pode olhar para trás sem se condenar.",
    future: "Um chamado ou um reencontro convida você a responder de outro jeito.",
    obstacle: "Culpa, ou julgamento severo, seu ou dos outros.",
    advice: "Perdoe o que for possível e atenda ao que insiste em chamar você.",
  },
  // O Mundo
  {
    past: "Você completou uma etapa importante, e ela serve de base para esta.",
    present: "As partes começam a se encaixar. Falta pouco para fechar o círculo.",
    future: "Uma conclusão feliz se aproxima, com horizontes mais largos.",
    obstacle: "A dificuldade de dar algo por terminado.",
    advice: "Conclua, comemore e só depois escolha a próxima estrada.",
  },
];
