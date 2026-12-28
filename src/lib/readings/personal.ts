import type { SoloReading } from "./types";

/** Leituras do arcano pessoal, na mesma ordem de ARCANA. */
export const PERSONAL: SoloReading[] = [
  // O Louco
  {
    more: "O zero não tem lugar fixo na sequência, e você também resiste a ocupar um só. Mudar de cidade, de assunto ou de turma lhe parece natural. Com o tempo, a trouxa no ombro ganha peso: são as experiências que ficaram, e vale abri-la de vez em quando para ver o que você já sabe.",
    love: "Você se aproxima com frescor e sem roteiro. Precisa de alguém que caminhe ao lado sem segurar pela manga. Avise quando quiser espaço, para que seu silêncio não pareça partida.",
    work: "Rende em começos, testes e lugares onde ninguém sabe ainda como se faz. A rotina rígida apaga seu interesse. Trabalhe perto de quem gosta de concluir, e aprenda um pouco com essa pessoa.",
    money: "Dinheiro, para você, é passagem para a próxima experiência. Uma reserva automática, separada antes de gastar, protege sua liberdade melhor do que a sorte.",
    wellbeing: "O corpo pede movimento e ar livre. Quando a inquietação aperta, uma caminhada sem destino resolve mais do que uma mudança radical de vida.",
    tip: "Escolha algo que você deixou pela metade e termine a menor parte possível ainda nesta semana.",
  },
  // O Mago
  {
    more: "Uma das mãos aponta para o céu e a outra para a terra: seu lugar é a ponte entre imaginar e executar. Você aprende rápido, fala bem e improvisa com o que houver. Isso abre muitas portas, e a maturidade chega quando você decide em quais delas não vai entrar.",
    love: "Sua conversa seduz e aproxima. Depois do encanto inicial, mostre também o que não domina: a intimidade cresce quando você deixa de se apresentar e passa a estar presente.",
    work: "Vai bem onde há autonomia para criar, vender, ensinar ou resolver. Assuma a autoria do que faz e prometa um pouco menos do que consegue entregar.",
    money: "Você enxerga maneiras de ganhar que outros não veem. O risco é abrir várias frentes ao mesmo tempo. Dê a cada ideia um prazo e um limite de gasto.",
    wellbeing: "Sua mente trabalha depois que o expediente acaba. Atividades manuais, como cozinhar, desenhar ou consertar algo, trazem a atenção de volta para o corpo.",
    tip: "Liste os projetos abertos e deixe à vista apenas um. Os outros podem esperar numa gaveta.",
  },
  // A Sacerdotisa
  {
    more: "O véu atrás dela deixa entrever um pedaço de água, e é assim que você conhece as coisas: por sinais, tons de voz, detalhes que passam despercebidos. Muita gente lhe conta segredos. Repare se alguém conhece os seus, porque guardar tudo também cansa.",
    love: "Você demora a se abrir e observa bastante antes. Quem fica ganha uma lealdade rara. Diga do que precisa sem esperar que a outra pessoa adivinhe.",
    work: "Tem talento para pesquisa, escuta, análise e tudo que exige discrição. Em reuniões, fale antes do fim: sua leitura da situação costuma chegar cedo e aparecer tarde.",
    money: "Seu instinto percebe quando uma proposta não fecha. Junte a ele os números escritos, porque intuição e planilha se dão melhor do que parece.",
    wellbeing: "Silêncio é alimento. Depois de dias cheios, você precisa de um tempo a sós para saber o que é seu e o que absorveu dos outros.",
    tip: "Escreva por cinco minutos ao acordar, sem reler. Depois de um mês, procure o que se repetiu.",
  },
  // A Imperatriz
  {
    more: "Ela se senta num jardim, sem pressa, com o trigo maduro aos pés. Sua criatividade funciona do mesmo modo: precisa de estação, de conforto e de contato com o que é bonito. Quando você se obriga a produzir como máquina, a fonte seca. Quando volta a cuidar de si, ela corre.",
    love: "Você ama com gestos: comida, toque, presença. Observe se cuida para demonstrar carinho ou para garantir que precisem de você. Receber também é uma forma de amar.",
    work: "Faz crescer equipes, produtos e ambientes. Áreas ligadas a criação, beleza, educação ou cuidado combinam com você. Peça reconhecimento pelo trabalho invisível que mantém tudo de pé.",
    money: "Gosta de qualidade e de dividir o que tem. Reserve uma parte fixa para o prazer e outra para o futuro, e assim a generosidade não vira aperto no fim do mês.",
    wellbeing: "Os sentidos são seu remédio: boa mesa, banho demorado, plantas, sono. Desconfie quando o cuidado com todos deixa você por último.",
    tip: "Nesta semana, faça por você um cuidado que costuma oferecer aos outros.",
  },
  // O Imperador
  {
    more: "Por baixo do manto há uma armadura, e as montanhas ao fundo são áridas. Você aprendeu cedo a dar conta e virou referência para muita gente. O que sustenta sua autoridade é a coerência. Ela cresce quando você admite uma dúvida ou muda uma regra que deixou de servir.",
    love: "Você demonstra amor resolvendo e protegendo. Às vezes, porém, a outra pessoa quer companhia e não solução. Pergunte qual das duas ela procura antes de agir.",
    work: "Liderança, gestão e planejamento lhe caem bem. Delegue de verdade: entregue a tarefa com a decisão junto, e aceite que alguém faça de outro jeito.",
    money: "Tem disciplina para construir patrimônio e pensar em décadas. Cuide para que a segurança não vire medo de gastar com o que dá alegria hoje.",
    wellbeing: "A tensão se instala nos ombros e no sono. Seu descanso precisa de hora marcada, como qualquer compromisso importante.",
    tip: "Escolha uma decisão pequena que sempre passa por você e entregue-a a outra pessoa.",
  },
  // O Hierofante
  {
    more: "Dois discípulos se ajoelham diante dele e duas chaves se cruzam aos seus pés. Você conhece as duas posições: a de quem pergunta e a de quem abre a porta. Pertencer a algo maior lhe faz bem, desde que sobre espaço para discordar sem perder o lugar.",
    love: "Valores em comum pesam mais do que afinidade de gostos. Você leva compromissos a sério. Lembre que a outra pessoa pode ter aprendido um jeito diferente e igualmente válido de amar.",
    work: "Ensinar, orientar e preservar conhecimento são seus pontos fortes. Boas instituições lhe dão base. Quando ouvir que sempre foi feito assim, pergunte por quê.",
    money: "Prefere caminhos testados e conselhos de confiança. É uma boa base, contanto que você entenda onde põe o dinheiro e não siga alguém apenas pela autoridade.",
    wellbeing: "Rituais simples organizam seu dia: um chá, uma oração, uma leitura. A constância vale mais do que a solenidade.",
    tip: "Escreva três regras pelas quais você vive e marque qual delas foi realmente escolhida por você.",
  },
  // Os Enamorados
  {
    more: "Na carta, um anjo abençoa duas figuras sem nada a esconder. É essa transparência que você procura, com os outros e consigo. A indecisão aparece quando você tenta agradar a dois lados. Ao perguntar o que seria coerente com seus valores, a resposta costuma estar pronta.",
    love: "Os vínculos são sua grande escola. Você deseja parceria de iguais, com desejo e conversa. Cuidado para não se moldar tanto ao outro que ninguém mais saiba do que você gosta.",
    work: "Brilha em parcerias, mediação e atividades com sentido pessoal. Um cargo bom no lugar errado pesa depressa. Avalie as propostas também pelas pessoas envolvidas.",
    money: "Gastos e escolhas financeiras seguem seu coração. Antes de uma compra grande, espere alguns dias: o que combina com você continua fazendo sentido depois.",
    wellbeing: "Conflitos sem conversa afetam seu apetite e seu sono. Resolver uma pendência afetiva costuma aliviar mais do que um dia de folga.",
    tip: "Pegue uma decisão adiada, escreva o que perde em cada caminho e veja qual perda você aceita.",
  },
  // O Carro
  {
    more: "O condutor deixou a cidade para trás e leva estrelas sobre a cabeça. Você se alimenta de meta, prazo e estrada. Há uma vulnerabilidade sob a armadura que poucos conhecem. Quando ela tem lugar na viagem, suas vitórias deixam de ser prova de valor e viram prazer.",
    love: "Você conquista com determinação e às vezes trata a relação como mais uma chegada. Reduza a marcha: o afeto acontece no trajeto, inclusive nos dias sem novidade.",
    work: "Ambientes com desafio, movimento e resultado visível tiram o melhor de você. Defina também o que significa parar, ou cada meta batida será trocada por outra maior.",
    money: "Tem impulso para ganhar e coragem para arriscar. Decida o limite de perda antes de entrar num negócio, enquanto a cabeça está fria.",
    wellbeing: "Exercício descarrega o excesso de energia. Preste atenção aos sinais de cansaço antes que o corpo puxe o freio por conta própria.",
    tip: "Escreva em uma frase para onde está indo neste momento. Se não couber em uma frase, escolha o rumo antes de correr.",
  },
  // A Força
  {
    more: "Sobre a cabeça dela paira o símbolo do infinito, o mesmo do Mago. Seu poder se renova porque não depende de vencer ninguém. As pessoas se acalmam ao seu lado e, por isso, trazem suas feras até você. Escolha de quais vai cuidar: nem todo leão é seu.",
    love: "Você acolhe o lado difícil de quem ama. Essa paciência é um presente quando existe esforço dos dois lados. Sem ele, dizer basta é o gesto mais corajoso.",
    work: "Lida bem com pressão, gente difícil e processos longos. Mostre o tamanho do que carrega, porque quem suporta com elegância acaba recebendo mais peso.",
    money: "Sua constância vence a pressa: pequenos valores guardados sempre dão resultado. Observe se você compra para compensar uma emoção que não teve espaço.",
    wellbeing: "Raiva e desejo precisam de saída. Dança, luta, canto ou terapia ajudam a escutar o leão antes que ele tenha que rugir.",
    tip: "Diga hoje, com calma e em poucas palavras, um incômodo que você vem engolindo.",
  },
  // O Eremita
  {
    more: "Dentro da lanterna há uma estrela, pequena e suficiente para o próximo passo. Você não precisa enxergar a estrada toda para seguir. Desconfia de respostas prontas e prefere descobrir por conta própria, o que leva mais tempo e cria raízes fundas.",
    love: "Tem poucos vínculos e muito profundos. Seu afastamento costuma ser recarga, mas quem está do outro lado não sabe disso. Diga quando volta.",
    work: "Rende com autonomia, concentração e tempo para se aprofundar. Pesquisa, escrita, consultoria e ofícios especializados combinam com você. Mostre o que descobriu antes que esteja perfeito.",
    money: "Vive bem com pouco e gasta com critério. Cuide para não cobrar barato pela sua experiência só porque ela lhe parece natural.",
    wellbeing: "Pausas sem tela e contato com a natureza devolvem clareza. Se o recolhimento durar demais e pesar, procure companhia ou apoio profissional.",
    tip: "Convide alguém de confiança para uma conversa sem pressa e conte o que você anda pensando.",
  },
  // A Roda da Fortuna
  {
    more: "Nos cantos da carta, quatro criaturas leem enquanto a roda gira. Elas ensinam seu melhor recurso: aprender com cada volta. Você já esteve em posições muito diferentes e entende gente de todo tipo. Ao reconhecer os padrões que se repetem, passa a participar do movimento.",
    love: "Encontros inesperados marcam sua história. Se o mesmo enredo volta com pessoas diferentes, olhe para o papel que você costuma assumir nele.",
    work: "Sua trajetória dificilmente será uma linha reta, e isso é um trunfo. Funciona bem em áreas que mudam depressa. Mantenha contatos e habilidades em dia para a próxima virada.",
    money: "Há fases de fartura e fases curtas. Guarde nas primeiras como quem conhece as segundas, e evite aumentar o custo de vida a cada melhora.",
    wellbeing: "Quando tudo muda, hábitos pequenos são sua âncora. Mesma hora de dormir, mesma caminhada, mesma xícara: escolha duas constantes.",
    tip: "Desenhe uma linha do tempo com suas grandes viradas e anote o que cada uma ensinou.",
  },
  // A Justiça
  {
    more: "Ela encara quem olha, com a espada erguida e a balança em equilíbrio. Você tem essa franqueza e muita gente pede que você arbitre. Por dentro, o tribunal nem sempre fecha. Fazer justiça inclui reconhecer contexto, limites e cansaço, os seus também.",
    love: "Reciprocidade é essencial para você. Fale do desequilíbrio quando ele ainda é pequeno. E deixe espaço para o que não se mede, porque o afeto varia de um dia para o outro.",
    work: "Tem perfil para direito, análise, gestão, revisão e negociação. Sua palavra ganha peso por ser imparcial. Decida mesmo quando faltar um dado: esperar a certeza total também tem custo.",
    money: "Contas claras lhe trazem paz. Registre acordos, inclusive com família e amigos, e reveja se o que você cobra corresponde ao que entrega.",
    wellbeing: "O excesso de autocrítica cansa como trabalho físico. Procure equilíbrio na semana inteira, sem exigir que cada dia seja perfeito.",
    tip: "Pense num erro seu e escreva o que diria a uma pessoa querida na mesma situação. Depois, diga isso a você.",
  },
  // O Enforcado
  {
    more: "Ele está preso por um pé só, com expressão serena, numa árvore viva. Você tem a rara capacidade de esperar que o sentido apareça. Isso faz de você alguém criativo e compassivo. Só confira, de tempos em tempos, se a pausa ainda ensina algo ou se virou morada.",
    love: "Você cede com facilidade e entende o lado de quem ama. Observe quem se adapta mais. Uma entrega saudável aumenta os dois, e nenhum precisa sumir para o outro caber.",
    work: "Enxerga soluções que ninguém considerou, porque muda a pergunta. Áreas criativas, terapêuticas ou de pesquisa lhe favorecem. Combine prazos com alguém para que a ideia desça da árvore.",
    money: "Não faz do dinheiro o centro da vida, o que lhe dá liberdade. Mesmo assim, olhe para ele: contas ignoradas prendem mais do que contas pagas.",
    wellbeing: "Descanso verdadeiro, meditação e alongamento fazem bem. Se a sensação de estar sem saída persistir, peça ajuda: ninguém precisa se soltar a sós.",
    tip: "Escolha um problema antigo e descreva-o do ponto de vista de outra pessoa envolvida.",
  },
  // A Morte
  {
    more: "O cavalo é branco e o estandarte traz uma rosa. Há beleza no seu modo de atravessar perdas e mudanças. Você já foi várias pessoas e percebe cedo quando algo terminou. O aprendizado está no intervalo: permitir-se sentir o fim antes de correr para o que vem depois.",
    love: "Vínculos superficiais não prendem você. Quando ama, aceita se transformar. Antes de cortar um laço de vez, verifique se é a relação que acabou ou só uma fase dela.",
    work: "É a pessoa certa para reestruturar, encerrar bem e recomeçar. Lida com crises que assustam os outros. Procure também tarefas de construção, para não viver só de demolir.",
    money: "Consegue cortar excessos sem drama e refazer a vida financeira do zero. Use esse talento antes da urgência, revendo assinaturas, dívidas e hábitos.",
    wellbeing: "Lutos pedem tempo e testemunhas. Rituais de despedida, escrever cartas ou esvaziar um armário ajudam o corpo a entender que acabou.",
    tip: "Desfaça-se de um objeto ligado a uma versão sua que já passou, e agradeça antes.",
  },
  // A Temperança
  {
    more: "O anjo passa a água de uma taça à outra sem derramar, e um caminho leva às montanhas iluminadas. Sua vida melhora por ajustes, raramente por saltos. Você sabe esperar o ponto certo. Essa mesma habilidade pode virar indefinição, então lembre que toda receita precisa de um sabor principal.",
    love: "Você traz calma e sabe conciliar. Mostre também suas preferências fortes, porque quem convive com você quer encontrar alguém ali, e não só um espelho tranquilo.",
    work: "Une pessoas, áreas e ideias que não conversavam. Vai bem em coordenação, saúde, ensino e criação. Defenda sua posição quando o meio-termo piorar o resultado.",
    money: "Moderação é seu ponto forte. Um plano simples, com parcelas pequenas e regulares, combina com você mais do que apostas ou cortes radicais.",
    wellbeing: "Seu corpo responde a ritmo: sono, água, comida e movimento em doses parecidas todos os dias. Os extremos cobram caro.",
    tip: "Identifique uma área em excesso e outra em falta, e mova meia hora por dia da primeira para a segunda.",
  },
  // O Diabo
  {
    more: "Esta é uma carta de matéria, humor e desejo, sem nenhuma condenação. Você percebe o que as pessoas querem e não se assusta com o lado sombrio de ninguém. Assumir as próprias vontades lhe dá liberdade. Quando elas ficam escondidas, passam a decidir por você.",
    love: "Paixão e intensidade fazem parte do seu jeito de amar. Preste atenção à diferença entre desejo e posse. O laço melhora quando ciúme e poder podem ser discutidos às claras.",
    work: "Ambição, negociação e carisma levam você longe. Defina de antemão o que não aceita fazer por resultado, pois é mais fácil manter um limite do que recuperá-lo.",
    money: "Você tem faro para lucro e gosto pelo que é bom. Fique de olho em compras por impulso, dívidas e apostas, que costumam prometer alívio e apertar a corrente.",
    wellbeing: "Prazer faz bem quando você consegue parar. Se um hábito já escolhe no seu lugar, falar com alguém de confiança ou um profissional é um passo de força.",
    tip: "Passe três dias sem um hábito automático e anote em que momentos ele faz falta.",
  },
  // A Torre
  {
    more: "O raio derruba a coroa do alto e deixa a base à mostra. Você fala o que os outros evitam e tem pouca tolerância a aparências. Muitas de suas melhores mudanças começaram em dias ruins. Com a experiência, passa a notar as rachaduras cedo e a reformar antes do desabamento.",
    love: "Você prefere uma verdade incômoda a uma paz falsa. Escolha a hora e o tom, porque honestidade também pode construir. Deixe entrar quem fica depois do temporal.",
    work: "Age com clareza em emergências e enxerga falhas de estrutura. Reformas, tecnologia, crises e investigação lhe caem bem. Ao apontar o problema, leve também um primeiro reparo.",
    money: "Imprevistos já lhe ensinaram muito. Uma reserva de emergência é a fundação que transforma susto em contratempo.",
    wellbeing: "A tensão acumulada procura saída. Exercício intenso, choro e conversa franca aliviam a pressão aos poucos, sem precisar de explosão.",
    tip: "Aponte uma rachadura que você vem ignorando e faça hoje o menor conserto possível.",
  },
  // A Estrela
  {
    more: "Ela se ajoelha com um pé na água e outro em terra, sem roupa e sem medo. Sua força está em continuar acreditando depois de ter visto o pior. As pessoas saem mais leves de perto de você. Lembre-se de encher os próprios jarros, porque ninguém derrama sem repor.",
    love: "Você oferece aceitação e deseja o mesmo em troca. Evite se apaixonar pelo potencial de alguém: olhe para o que a pessoa faz agora, com carinho e com realismo.",
    work: "Criação, cuidado, arte e causas coletivas lhe dão sentido. Divulgue o que faz sem esperar que descubram. Um calendário simples ajuda a inspiração a virar obra.",
    money: "Costuma doar tempo e talento. Pôr preço no seu trabalho não diminui o propósito dele e garante que você possa continuar.",
    wellbeing: "Água, céu aberto e noites bem dormidas restauram você. Permita-se dias de tristeza sem achar que perdeu a esperança.",
    tip: "Escolha um sonho e marque na agenda uma hora para o primeiro passo concreto.",
  },
  // A Lua
  {
    more: "Um caminho sai da água, passa entre as torres e some no horizonte. Você vive bem nesse território em que as coisas ainda não têm nome. Seus humores têm marés, e conhecê-las é metade da sabedoria. Decisões importantes ficam melhores quando esperam a maré baixar.",
    love: "Você sente a mudança de clima antes de qualquer palavra. Confirme o que percebeu, porque a imaginação às vezes completa a história com um medo antigo.",
    work: "Tem dom para arte, narrativa, cuidado e tudo que envolve emoção humana. Peça instruções claras e prazos por escrito, que ajudam a separar fato de impressão.",
    money: "Números nebulosos geram ansiedade. Uma olhada semanal nas contas, curta e sem culpa, espanta a maior parte dos fantasmas. Leia com calma o que for assinar.",
    wellbeing: "O sono é seu termômetro. Cuide da noite: pouca luz, menos notícias, um caderno por perto. Se a angústia for constante, busque apoio profissional.",
    tip: "Diante de uma preocupação, faça duas colunas: o que eu sei e o que eu imagino.",
  },
  // O Sol
  {
    more: "Uma criança cavalga sem rédeas, de braços abertos, com girassóis atrás do muro. Você tem o dom de simplificar e de fazer os outros se sentirem bem-vindos. Sua luz fica mais verdadeira quando não precisa de plateia, e quando você admite um dia cinzento sem pedir desculpas.",
    love: "Você ama com calor, humor e generosidade. Deixe que cuidem de você também. E divida o centro da cena: escutar com atenção é outra forma de iluminar.",
    work: "Comunica bem, motiva e dá visibilidade ao que toca. Liderança, ensino e palco lhe favorecem. Dê crédito em voz alta a quem trabalha com você.",
    money: "O otimismo abre portas e às vezes esconde a conta. Comemore as conquistas com um valor definido e guarde uma parte de cada ganho.",
    wellbeing: "Luz natural, brincadeira e movimento mantêm sua vitalidade. O descanso também conta: até o sol se põe todos os dias.",
    tip: "Conte a alguém próximo uma coisa que não vai bem, sem transformar em piada.",
  },
  // O Julgamento
  {
    more: "Figuras se erguem de braços abertos ao som do anjo. Você passa por fases em que a vida antiga já não serve e algo chama com insistência. Seu dom é dar sentido ao que aconteceu e ajudar outros a fazer o mesmo. O passado explica muito, mas não precisa decidir o próximo capítulo.",
    love: "Conversas honestas sobre o que passou curam seus vínculos. Perdoar pode incluir a volta ou a despedida. Nos dois casos, você deixa de carregar o processo.",
    work: "Precisa sentir que o trabalho responde a uma vocação. Mudanças de carreira são comuns no seu caminho. Aproveite o que já aprendeu, porque nada disso se perde.",
    money: "Revise sem culpa as decisões antigas. Renegociar uma dívida ou rever uma crença de família sobre dinheiro pode abrir um tempo novo.",
    wellbeing: "O julgamento constante, seu ou dos outros, pesa no corpo. Música, canto e respiração ajudam a trocar a cobrança pela escuta.",
    tip: "Escreva uma carta de perdão a quem você era há dez anos. Não precisa mostrar a ninguém.",
  },
  // O Mundo
  {
    more: "A figura dança com um bastão em cada mão, cercada pelos mesmos quatro seres da Roda. Agora, porém, o centro é dela. Você junta experiências distantes e faz delas um conjunto. Às vezes adia o final por medo do vazio que vem depois. Ele é só o espaço da próxima dança.",
    love: "Você busca alguém com vida própria para dividir a sua. Gosta de ampliar horizontes a dois. Cuide para que a vontade de abraçar o mundo deixe tempo para quem está em casa.",
    work: "Tem visão do todo e capacidade de levar projetos longos até o fim. Atividades internacionais, culturais ou de coordenação combinam com você. Celebre as entregas antes de abrir a seguinte.",
    money: "Pensa bem em ciclos completos: planejar, cumprir, colher. Dê nome e data a cada objetivo, e saiba reconhecer quando já tem o suficiente.",
    wellbeing: "Dança, viagem e contato com outras culturas renovam você. Procure um equilíbrio entre corpo, afeto, trabalho e sentido.",
    tip: "Faça uma lista do que você concluiu nos últimos doze meses e comemore um item dela.",
  },
];
