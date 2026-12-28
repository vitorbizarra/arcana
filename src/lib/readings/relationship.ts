import type { PairReading } from "./types";

/** Leituras do arcano do relacionamento, na mesma ordem de ARCANA. Valem para qualquer vínculo. */
export const RELATIONSHIP: PairReading[] = [
  // O Louco
  {
    more: "Perto um do outro, vocês ficam mais jovens. Este vínculo não cabe bem em rótulos e convive melhor com perguntas do que com garantias. Ele se mantém vivo enquanto houver algo a descobrir, inclusive naquilo que cada um julga já saber sobre o outro.",
    affection: "O carinho aparece em surpresas, piadas internas e planos de última hora. Digam também o óbvio: que a presença do outro importa, mesmo quando ninguém está de partida.",
    projects: "Ótimos para começar, menos para concluir. Dividam as etapas e definam quem segura o final. Viagens e ideias experimentais são o território de vocês.",
    money: "O impulso de um anima o outro. Criem um fundo para aventuras e combinem que nenhum dos dois mexe na reserva sem conversar.",
    conflict: "A tentação é mudar de assunto ou sair de cena. Se alguém precisar de ar, diga a que horas volta para terminar a conversa.",
    tip: "Uma vez por mês, um escolhe um programa que nenhum dos dois conhece. No mês seguinte, trocam.",
  },
  // O Mago
  {
    more: "Há estímulo mental de sobra entre vocês. Um traz a faísca, o outro encontra a ferramenta, e os papéis se alternam. O vínculo floresce quando essa inteligência serve à verdade. Quando serve para convencer ou impressionar, a mágica perde a graça.",
    affection: "Palavras contam muito aqui. Elogios, mensagens e conversas longas alimentam a ligação. Acompanhem o que dizem com gestos que confirmem.",
    projects: "Boa dupla para criar, vender ou ensinar algo. Definam quem decide o quê e terminem uma ideia antes de abrir a próxima.",
    money: "Vocês encontram saídas engenhosas. Mantenham os números à vista dos dois, porque truques com dinheiro corroem a confiança.",
    conflict: "Os dois argumentam bem, e vencer pode virar o objetivo. Troquem a réplica por uma pergunta e procurem o que está por trás do argumento.",
    tip: "Ensinem um ao outro, neste mês, uma habilidade que cada um domina.",
  },
  // A Sacerdotisa
  {
    more: "Existe entre vocês um idioma que quase não usa palavras. Um olhar basta em muitas situações, e isso cria uma intimidade rara. Mesmo assim, ninguém lê pensamentos o tempo todo. O vínculo se aprofunda quando cada um conta o que sente antes de ser adivinhado.",
    affection: "O carinho é discreto e fiel. Momentos calmos a dois valem mais do que grandes demonstrações. Respeitem o que o outro ainda não quer contar.",
    projects: "Vão bem em estudo, pesquisa e trabalhos que pedem sigilo ou sensibilidade. Ponham combinados por escrito para não depender de subentendidos.",
    money: "É um tema que vocês tendem a evitar. Abram o assunto com delicadeza, contem o que preocupa e não escondam dívidas.",
    conflict: "O silêncio pode ser descanso ou castigo, e o outro não sabe qual é. Avisem: preciso pensar, falamos amanhã.",
    tip: "Perguntem um ao outro: o que você acha que eu já sei, mas nunca me disse?",
  },
  // A Imperatriz
  {
    more: "Este é um laço de colo, mesa posta e coisas que crescem. Quem se aproxima de vocês costuma se sentir em casa. A abundância pede atenção ao equilíbrio, porque cuidar demais pode sufocar e receber demais pode acomodar. Alternem os papéis.",
    affection: "Toque, comida e presença falam por vocês. Descubram como cada um gosta de receber carinho, já que pode ser diferente do modo como oferece.",
    projects: "Tudo que se cultiva combina com a dupla: casa, arte, negócio, família. Deem tempo às ideias e podem o que cresceu em excesso.",
    money: "Há generosidade e gosto pelo conforto. Definam juntos quanto vai para o prazer e quanto fica guardado para a próxima estação.",
    conflict: "Mágoas aparecem como cuidado retirado ou cobrado. Falem da necessidade diretamente, sem apresentar a lista do que já fizeram.",
    tip: "Preparem uma refeição juntos nesta semana, com as tarefas trocadas em relação ao costume.",
  },
  // O Imperador
  {
    more: "Vocês oferecem um ao outro algo sólido em que se apoiar. Palavra dada tem valor, e o futuro costuma entrar na conversa. A solidez fica ainda melhor com janelas: brincadeira, improviso e a liberdade de rever uma decisão que já não serve.",
    affection: "O amor se mostra em atos de proteção e constância. Acrescentem ternura explícita, porque lealdade silenciosa às vezes passa por frieza.",
    projects: "Têm fôlego para empreender, construir e administrar. Distribuam o comando por área, de modo que cada um tenha a última palavra em alguma.",
    money: "Planejar é um talento da dupla. Façam um orçamento comum, com metas longas, e deixem a cada um uma parte livre de explicações.",
    conflict: "O risco é a disputa por quem manda. Voltem ao objetivo comum e proponham duas soluções possíveis em vez de um ultimato.",
    tip: "Revejam juntos uma regra da convivência e decidam se ela fica, muda ou sai.",
  },
  // O Hierofante
  {
    more: "Algo maior do que a simpatia sustenta esta ligação: uma crença, uma história, um jeito de entender a vida. Vocês podem ser mestres um do outro, desde que a cátedra troque de dono. Diferenças de fé ou de criação enriquecem quando são tratadas com curiosidade.",
    affection: "Datas, tradições e pequenos rituais mantêm o carinho aceso. Criem alguns que sejam só de vocês, além dos que herdaram.",
    projects: "Ensino, cultura, comunidade e causas comuns favorecem a dupla. Aproveitem a experiência de quem já fez e registrem o que aprenderem.",
    money: "Cada um traz lições de casa sobre dinheiro. Contem de onde elas vêm antes de discutir quem está certo.",
    conflict: "Cuidado com o tom de sermão. Falem do que sentem e do que precisam, sem recorrer ao que seria o certo para todo mundo.",
    tip: "Inventem um ritual semanal de quinze minutos e mantenham-no por dois meses.",
  },
  // Os Enamorados
  {
    more: "Vocês se veem com nitidez, e isso atrai e assusta. A ligação funciona como espelho: mostra qualidades esquecidas e também pontos sensíveis. Ela pede que os dois continuem inteiros. Quando um abre mão de ser quem é para agradar, o encontro perde justamente o que tinha de especial.",
    affection: "Há afinidade e vontade de estar perto. Entre casais, o desejo se renova com conversa. Entre amigos ou parentes, com escolha: procurem-se sem precisar de motivo.",
    projects: "Trabalham melhor quando acreditam no que fazem. Decidam juntos as grandes questões e deem autonomia nas pequenas.",
    money: "Prioridades diferentes podem gerar atrito. Descubram o que cada gasto representa para o outro antes de negociar valores.",
    conflict: "Fugir de uma decisão prolonga o mal-estar. Ponham as opções na mesa e escolham, sabendo que cada caminho deixa algo para trás.",
    tip: "Contem um ao outro por que escolheram, hoje, continuar nesta relação.",
  },
  // O Carro
  {
    more: "Este vínculo gosta de movimento. Vocês se animam mutuamente e chegam mais longe do que chegariam separados. Só que uma relação sem paradas vira logística. Reservem momentos sem meta nenhuma, em que o único assunto seja como cada um está.",
    affection: "Orgulho e torcida são a linguagem da dupla. Comemorem as conquistas do outro como suas e ofereçam colo também nas derrotas.",
    projects: "Metas ousadas motivam os dois. Combinem destino, prazo e quem dirige em cada trecho. Alternar o volante evita desgaste.",
    money: "Um objetivo concreto, como uma viagem ou um imóvel, faz vocês pouparem com gosto. Definam limites de risco antes de acelerar.",
    conflict: "A competição pode entrar pela porta dos fundos. Lembrem que estão no mesmo carro: se um perde a discussão, os dois param.",
    tip: "Façam um passeio sem destino e sem falar de trabalho ou de pendências.",
  },
  // A Força
  {
    more: "Cada um conhece a fera do outro e não foge dela. Essa aceitação cura muita coisa e permite que os dois sejam menos defendidos. Para o vínculo continuar saudável, a gentileza precisa vir dos dois lados, e ninguém deve ocupar para sempre o papel de quem acalma.",
    affection: "Ternura firme, toque e paciência. Vocês sabem esperar o tempo do outro. Digam também quando precisam de cuidado, sem esperar o limite.",
    projects: "Têm resistência para empreitadas longas. Distribuam o peso e façam pausas programadas, antes que a exaustão decida por vocês.",
    money: "Constância é o trunfo: metas modestas, cumpridas todo mês. Conversem sem julgamento sobre os impulsos de compra de cada um.",
    conflict: "O perigo é engolir incômodos até o rugido. Falem cedo e baixo. Se houver medo ou agressão, paciência não é a resposta: busquem ajuda.",
    tip: "Cada um completa a frase: eu sinto segurança com você quando...",
  },
  // O Eremita
  {
    more: "Vocês não precisam preencher cada minuto com conversa. A companhia do outro permite pensar, ler, trabalhar lado a lado. É uma ligação que amadurece com os anos e valoriza a verdade. Só peçam notícias de vez em quando, porque duas lanternas distantes iluminam pouco.",
    affection: "O carinho é sóbrio e consistente. Uma pergunta bem feita vale por um buquê. Combinem quanto espaço cada um precisa, sem tomar isso como rejeição.",
    projects: "Rendem em estudos, escrita e trabalhos minuciosos. Dividam em partes independentes e marquem encontros para juntar as descobertas.",
    money: "Vida simples e gastos pensados. Cuidem para que a prudência não elimine os pequenos prazeres compartilhados.",
    conflict: "Os dois podem se fechar na própria montanha. Definam um prazo para a volta e quem dá o primeiro passo, alternando a cada vez.",
    tip: "Leiam o mesmo livro ou vejam o mesmo filme separadamente e conversem depois.",
  },
  // A Roda da Fortuna
  {
    more: "Entre vocês nada fica igual por muito tempo. Há épocas de proximidade intensa e outras de distância, e ambas fazem parte. Saber em que ponto da roda estão evita sustos. A história comum, com suas voltas, é o eixo que dá sentido às mudanças.",
    affection: "Surpresas e reencontros reacendem a ligação. Nas fases mais frias, mantenham um gesto fixo, como uma ligação aos domingos.",
    projects: "Aproveitam bem as oportunidades. Tenham um plano principal e um alternativo, e revejam os papéis quando as circunstâncias mudarem.",
    money: "As condições de cada um podem oscilar. Combinem contribuições proporcionais e guardem nos meses de sobra.",
    conflict: "Se a mesma briga volta, ela tem uma causa que ainda não foi nomeada. Procurem o padrão em vez do culpado da vez.",
    tip: "Relembrem três viradas que viveram juntos e o que ajudou em cada uma.",
  },
  // A Justiça
  {
    more: "Vocês exigem honestidade e, em troca, oferecem confiança. As conversas difíceis existem e costumam terminar com acordos. O equilíbrio, porém, não é divisão exata: há semanas em que um carrega setenta e o outro trinta. O que importa é que a balança se mova.",
    affection: "Respeito é o alicerce do carinho. Acrescentem gratuidade: um presente sem ocasião, um favor que ninguém vai contabilizar.",
    projects: "Boa dupla para sociedades e negociações. Escrevam o combinado, com deveres, prazos e o que acontece se alguém quiser sair.",
    money: "Transparência total funciona melhor. Decidam se dividem por igual ou conforme a renda, e revisem quando a situação mudar.",
    conflict: "Evitem montar processos com provas antigas. Tratem de um assunto por vez e reconheçam cada um a própria parte.",
    tip: "Façam uma lista das tarefas de cada um e troquem duas delas por uma semana.",
  },
  // O Enforcado
  {
    more: "Esta ligação dificilmente segue o calendário esperado. Pode exigir espera, distância ou uma mudança de planos, e ensina os dois a olhar de outro ângulo. A entrega é bonita quando circula. Verifiquem de tempos em tempos se um deles não está sempre de cabeça para baixo.",
    affection: "O amor aparece como paciência e compreensão. Agradeçam em voz alta as concessões do outro, para que não virem obrigação.",
    projects: "Soluções originais surgem quando vocês param de insistir. Aceitem um ritmo mais lento, com uma data para decidir se seguem.",
    money: "Pode haver sacrifício de um pelo outro. Combinem por quanto tempo e como será compensado, mesmo entre pessoas que se amam.",
    conflict: "A mágoa calada costuma vestir roupa de bondade. Quem cedeu deve dizer quanto custou, e quem recebeu deve escutar sem se defender.",
    tip: "Numa divergência, defenda por cinco minutos o ponto de vista do outro. Depois, invertam.",
  },
  // A Morte
  {
    more: "Vocês se conheceram para mudar, ou mudaram muito desde que se conheceram. Fases inteiras já ficaram para trás. A saudade do início é natural, mas o vínculo vive melhor quando os dois se apresentam de novo, como são agora, com curiosidade pelo que vem.",
    affection: "A intimidade é profunda e pouco enfeitada. Vocês se acompanham em perdas e recomeços. Celebrem também a leveza quando ela aparecer.",
    projects: "Sabem encerrar o que não funciona e reaproveitar o que presta. Avaliem projetos antigos sem apego e abram espaço para um novo.",
    money: "Mudanças de vida pedem contas refeitas. Encerrem dívidas e hábitos caros em conjunto, com um plano simples.",
    conflict: "Não usem o fim da relação como ameaça em cada briga. Perguntem o que precisa acabar: um costume, um papel, uma expectativa.",
    tip: "Cada um conta uma coisa que mudou em si no último ano e que o outro talvez não tenha notado.",
  },
  // A Temperança
  {
    more: "Vocês encontram um ritmo que nenhum dos dois teria a sós. Um esfria o que o outro esquenta, e a convivência faz bem à saúde de ambos. Para a mistura não perder o gosto, preservem as diferenças: opiniões próprias, amigos próprios, um pouco de tempero.",
    affection: "Carinho tranquilo e diário. A delicadeza no trato é um tesouro. De vez em quando, provoquem uma surpresa para quebrar a calmaria.",
    projects: "Combinam talentos opostos com naturalidade. Avancem por etapas e ajustem a receita no caminho, sem recomeçar do zero.",
    money: "Um costuma poupar e o outro gastar, e juntos chegam ao ponto certo. Definam uma quantia a partir da qual a decisão é dos dois.",
    conflict: "A busca de paz pode adiar conversas necessárias. Discordar com calma também é harmonia. Falem antes que a água turve.",
    tip: "Digam uma diferença do outro que antes incomodava e hoje faz bem a vocês.",
  },
  // O Diabo
  {
    more: "Vocês se atiçam. Há humor, provocação, ambição e pouca cerimônia. Por ser tão magnética, a ligação pede lucidez: combinados claros, vida própria e liberdade para dizer não. Quando a escolha está garantida, a intensidade deixa de prender e passa a divertir.",
    affection: "Entre casais, o desejo é um forte ponto de união. Em qualquer vínculo, a atenção do outro vicia um pouco. Cultivem afeto fora dos momentos de pico.",
    projects: "Ambição compartilhada produz muito. Definam limites éticos e horários, para que o trabalho não devore a relação.",
    money: "Dinheiro pode virar instrumento de poder. Os dois devem ter acesso às informações e autonomia. Cuidado com luxos e dívidas em dupla.",
    conflict: "Fiquem longe de chantagem, vigilância e provocações. Se há medo, controle ou agressão, procurem apoio de fora sem demora.",
    tip: "Cada um passa um dia com seus próprios amigos ou interesses e volta com algo para contar.",
  },
  // A Torre
  {
    more: "Conversar com franqueza é o que vocês fazem de mais arriscado e de melhor. A ligação já passou ou passará por abalos que obrigam a rever o projeto. Depois deles, procurem o que ficou de pé. É com esse material, e não com a fachada antiga, que se constrói.",
    affection: "O carinho é direto e sem enfeite. Depois de um momento difícil, a reparação importa: um abraço, um pedido de desculpas, uma presença calma.",
    projects: "São bons para reformar o que não funciona. Façam revisões frequentes, porque um ajuste cedo evita uma demolição depois.",
    money: "Previnam-se: reserva, seguros e informações partilhadas. Contem logo um problema financeiro, antes que ele apareça sozinho.",
    conflict: "As discussões podem explodir. Combinem uma palavra para pausar e retomem com a cabeça fria. Violência nunca faz parte do acordo.",
    tip: "Perguntem um ao outro: há algo pequeno que devíamos consertar agora, enquanto é fácil?",
  },
  // A Estrela
  {
    more: "Esta relação tem algo de convalescença feliz. Vocês chegaram com cicatrizes e encontraram um lugar para respirar. A confiança cresce porque ninguém precisa fingir. Guardem os pés na terra: ver o outro como ele é vale mais do que admirá-lo de longe.",
    affection: "Gentileza, escuta e incentivo. Vocês lembram ao outro do que ele é capaz. Ofereçam isso sem assumir a tarefa de salvar ninguém.",
    projects: "Criação artística, causas e sonhos de longo prazo são um bom terreno. Transformem cada visão em uma lista curta com datas.",
    money: "O idealismo pode deixar as contas em segundo plano. Marquem um encontro mensal com os números e um objetivo que inspire os dois.",
    conflict: "A decepção vem quando a imagem ideal racha. Digam o que esperavam, escutem o que é possível e ajustem o sonho ao real.",
    tip: "Numa noite aberta, contem um ao outro um desejo que nunca disseram a ninguém.",
  },
  // A Lua
  {
    more: "Vocês partilham um mundo interno povoado de imagens, lembranças e pressentimentos. Isso traz uma cumplicidade difícil de explicar a quem está de fora. A mesma sensibilidade amplia os medos. Quando algo parecer estranho, tragam para a luz da conversa antes que vire enredo.",
    affection: "O carinho se faz de sutilezas. Deem segurança com palavras simples e repetidas: estou aqui, está tudo bem entre nós.",
    projects: "Arte, histórias e trabalhos com emoção favorecem a dupla. Confirmem por escrito prazos e tarefas, porque o vago confunde.",
    money: "Evitem segredos e suposições. Olhem juntos os extratos e esclareçam cada empréstimo ou combinado.",
    conflict: "Muitas brigas começam no que alguém imaginou. Usem a fórmula: quando você fez isso, eu pensei aquilo. Foi assim mesmo?",
    tip: "Troquem sonhos, músicas ou lembranças de infância numa noite sem telas.",
  },
  // O Sol
  {
    more: "É fácil gostar de vocês juntos. A alegria é sincera e contagia quem está em volta. Ela fica mais forte quando não precisa esconder nada: o cansaço de um, a tristeza do outro. Um vínculo solar também sabe fazer sombra para o descanso.",
    affection: "Riso, abraço e demonstrações abertas. Elogiem em público e perguntem em particular como o outro está de verdade.",
    projects: "Têm carisma para liderar, ensinar e reunir gente. Dividam os aplausos e escolham alguém para cuidar dos detalhes.",
    money: "A generosidade é grande e as festas também. Estabeleçam um valor para celebrar e mantenham as contas tão claras quanto a relação.",
    conflict: "O orgulho pode atrapalhar, assim como a pressa de voltar a ficar bem. Terminem a conversa antes de fazer a piada.",
    tip: "Repitam uma brincadeira ou um programa de quando se conheceram.",
  },
  // O Julgamento
  {
    more: "Vocês fazem um ao outro as perguntas que importam. A relação pode retomar uma história antiga, da família ou de amores anteriores, e oferecer um desfecho diferente. Para isso, cada um precisa ser recebido como é hoje, sem ficar preso ao pior dia que já teve.",
    affection: "Reconhecer o crescimento do outro é a melhor prova de amor. Digam: eu vi o quanto você mudou.",
    projects: "Um propósito comum mobiliza os dois. Revisem o que já tentaram, guardem as lições e respondam ao que chama agora.",
    money: "Resolvam pendências antigas e conversem sobre heranças, empréstimos e culpas. Depois do acerto, considerem a página virada.",
    conflict: "Erros perdoados não devem voltar como munição. Se algo ainda dói, digam que o perdão está em andamento.",
    tip: "Cada um pede desculpas por uma coisa específica, e o outro apenas agradece.",
  },
  // O Mundo
  {
    more: "Vocês formam um conjunto em que cada um continua dançando com as próprias pernas. A ligação aproxima lugares, pessoas e interesses que não se encontrariam de outro modo. Os finais de etapa merecem cuidado, porque é neles que vocês decidem se querem outra volta.",
    affection: "Há admiração e liberdade. Mostrem interesse pelo mundo do outro: seus amigos, sua origem, seus assuntos preferidos.",
    projects: "Concluem o que começam. Viagens, estudos e trabalhos que cruzam fronteiras favorecem a dupla. Celebrem antes de planejar o próximo.",
    money: "Pensem em ciclos: definir, juntar, realizar. Um objetivo grande por vez evita que os recursos se espalhem.",
    conflict: "O desconforto surge quando um já terminou uma fase e o outro não. Perguntem em que momento cada um está e ajustem o passo.",
    tip: "Escolham juntos o tema do próximo ano de vocês e escrevam-no em um lugar visível.",
  },
];
