/** Detalhe do desenho. `x` e `y` são a posição na carta, em porcentagem. */
export type CardSymbol = { x: number; y: number; name: string; text: string };

const at = (x: number, y: number, name: string, text: string): CardSymbol => ({ x, y, name, text });

/** Símbolos de cada carta, na mesma ordem de ARCANA. */
export const SYMBOLS: CardSymbol[][] = [
  // O Louco
  [
    at(71, 19, "A trouxa", "Toda a bagagem cabe num pano. Ela guarda o que ficou das experiências anteriores, ainda por abrir."),
    at(85, 28, "A rosa branca", "Pureza de intenção. O Louco parte sem malícia e sem cálculo."),
    at(79, 70, "O cão", "O instinto que acompanha e avisa. Late para alertar sobre a borda e também para animar a partida."),
    at(24, 73, "O precipício", "O risco de todo começo. A carta não mostra a queda, só o instante antes do passo."),
  ],
  // O Mago
  [
    at(45, 19, "O infinito", "Energia que circula sem se esgotar. O mesmo sinal aparece sobre a cabeça da Força."),
    at(17, 11, "O bastão erguido", "Uma mão busca no alto, a outra aponta para o chão: a ideia desce e vira coisa concreta."),
    at(24, 54, "Os quatro naipes", "Copa, ouros, espada e bastão sobre a mesa: emoção, matéria, pensamento e vontade à disposição."),
    at(60, 74, "Rosas e lírios", "Desejo e pureza no mesmo jardim. O Mago precisa dos dois para criar."),
  ],
  // A Sacerdotisa
  [
    at(11, 52, "A coluna negra", "O B é de Boaz, nome de uma das colunas do templo de Salomão. Representa a força e o que está oculto."),
    at(82, 52, "A coluna clara", "O J é de Jaquim, a outra coluna. Entre as duas, a Sacerdotisa não escolhe lado: ela guarda a passagem."),
    at(47, 54, "O pergaminho", "Traz a palavra TORA e está em parte coberto pelo manto. Há um saber que só se mostra a quem espera."),
    at(72, 78, "A lua", "Aos pés dela, a lua crescente lembra os ciclos, a intuição e as marés da emoção."),
  ],
  // A Imperatriz
  [
    at(44, 16, "A coroa de estrelas", "Doze estrelas, como os meses e os signos. Ela governa pelo ritmo da natureza."),
    at(24, 66, "O escudo com Vênus", "O símbolo do planeta do amor e da beleza, num escudo em forma de coração."),
    at(45, 82, "O trigo", "A colheita madura. O que ela cuidou com paciência agora alimenta."),
    at(88, 47, "A água", "Corre do bosque até o jardim. É a emoção que mantém tudo fértil."),
  ],
  // O Imperador
  [
    at(22, 54, "Os carneiros", "As cabeças no trono lembram Áries: iniciativa, coragem e vontade de abrir caminho."),
    at(16, 34, "O cetro", "Uma cruz com alça, parecida com a ankh egípcia, símbolo da vida que ele se compromete a proteger."),
    at(68, 63, "A armadura", "Debaixo do manto, as pernas de metal. Mesmo sentado, ele continua pronto para defender."),
    at(87, 38, "As montanhas", "Áridas e firmes. O poder dá solidez, mas pede cuidado para não secar o que está em volta."),
  ],
  // O Hierofante
  [
    at(21, 20, "A mão erguida", "Dois dedos para cima e dois dobrados: uma parte do ensinamento é dita, outra fica velada."),
    at(76, 21, "A cruz tripla", "Os três braços costumam ser lidos como três planos: corpo, mente e espírito."),
    at(49, 84, "As chaves cruzadas", "Abrem o que se vê e o que não se vê. O conhecimento é uma porta e precisa das duas."),
    at(16, 69, "Os discípulos", "Um veste rosas, o outro, lírios. Paixão e pureza chegam juntas para aprender."),
  ],
  // Os Enamorados
  [
    at(50, 21, "O anjo", "Abençoa o encontro e lembra que toda escolha importante pede consciência."),
    at(14, 57, "A serpente", "Enrolada na árvore dos frutos, atrás da mulher, é a tentação e também o conhecimento."),
    at(86, 47, "A árvore de chamas", "Doze chamas atrás do homem, uma para cada signo: o desejo em todas as suas formas."),
    at(46, 73, "A montanha", "Entre os dois há uma subida. O amor é encontro e também caminho."),
  ],
  // O Carro
  [
    at(48, 12, "O dossel de estrelas", "O céu viaja com ele. A vontade humana avança debaixo de algo maior."),
    at(20, 70, "A esfinge negra", "Uma das forças que puxam o carro. Repare que não há rédeas: ela obedece à vontade."),
    at(76, 70, "A esfinge branca", "A força oposta. O carro só anda quando as duas concordam com a direção."),
    at(12, 43, "A cidade", "Ficou para trás. Toda conquista começa por deixar um lugar conhecido."),
  ],
  // A Força
  [
    at(17, 19, "O infinito", "O mesmo sinal do Mago. A força que nasce da calma não se esgota."),
    at(35, 53, "As mãos na boca do leão", "Ela não luta nem amarra. Toca o leão com as mãos nuas, e o gesto basta."),
    at(66, 62, "O leão", "Os instintos, a raiva e o desejo. Ninguém os mata: aprende-se a conviver com eles."),
    at(56, 42, "A guirlanda de flores", "Liga a mulher e a fera. O laço entre as duas é feito de delicadeza, e não de corrente."),
  ],
  // O Eremita
  [
    at(16, 22, "A lanterna", "Dentro dela brilha uma estrela de seis pontas. Ilumina só o próximo passo, e isso é suficiente."),
    at(37, 45, "O cajado", "O apoio de quem já andou muito. É a experiência em que ele se firma."),
    at(48, 13, "O capuz", "O recolhimento. Para ouvir a si, ele diminui o barulho do mundo."),
    at(83, 84, "A neve", "O topo da montanha, frio e silencioso. A sabedoria teve um preço de esforço e solidão."),
  ],
  // A Roda da Fortuna
  [
    at(46, 16, "A esfinge", "Quieta no alto, com a espada. É o equilíbrio de quem observa o giro sem se deixar levar."),
    at(14, 50, "A serpente", "Desce por um lado da roda. Lembra que toda fase passa, inclusive as de queda."),
    at(84, 53, "A figura que sobe", "Costuma ser vista como Anúbis, o guia egípcio. Do outro lado da roda, algo já está subindo."),
    at(18, 85, "Os seres que leem", "Nos quatro cantos, anjo, águia, touro e leão estudam. Cada volta é uma lição."),
  ],
  // A Justiça
  [
    at(16, 33, "A espada", "De pé e com dois gumes. A verdade corta para os dois lados, também para quem a segura."),
    at(80, 57, "A balança", "Pesa os fatos antes da sentença. Está na mão esquerda, a do lado do coração."),
    at(48, 26, "A coroa", "A pedra quadrada no centro sugere um pensamento claro e bem assentado."),
    at(68, 21, "O véu", "Estendido entre as colunas, separa o julgamento humano do que não conseguimos ver."),
  ],
  // O Enforcado
  [
    at(47, 72, "A luz na cabeça", "O halo aparece justamente quando ele para de se debater. A pausa trouxe entendimento."),
    at(52, 15, "O pé amarrado", "Só um pé está preso. A posição parece castigo, mas o rosto sereno sugere escolha."),
    at(38, 38, "A perna cruzada", "Forma um quatro, número da estabilidade. Mesmo de cabeça para baixo, há ordem."),
    at(84, 12, "A madeira viva", "Da trave ainda brotam folhas. A espera não é morta: algo cresce nela."),
  ],
  // A Morte
  [
    at(61, 16, "O estandarte da rosa", "Uma rosa branca sobre fundo negro: a vida e a beleza que continuam depois do fim."),
    at(83, 39, "O sol entre as torres", "Ninguém sabe dizer se nasce ou se põe. Nesta carta, fim e começo são a mesma luz."),
    at(76, 58, "O bispo", "Diante da mudança, cargos e riquezas não servem de escudo. Ela chega para todos."),
    at(67, 78, "A criança", "É a única que olha para o cavaleiro sem medo. A inocência aceita a transformação."),
  ],
  // A Temperança
  [
    at(47, 38, "As duas taças", "A água passa de uma à outra sem se perder. É a arte de misturar na medida certa."),
    at(47, 77, "Um pé na água", "O outro está em terra firme. Emoção e realidade recebem o mesmo peso."),
    at(14, 54, "O caminho e a luz", "A trilha sobe até um brilho em forma de coroa. O equilíbrio leva a algum lugar."),
    at(77, 53, "As íris", "Lembram Íris, a mensageira grega do arco-íris, que ligava o céu e a terra."),
  ],
  // O Diabo
  [
    at(48, 73, "A corrente", "Está frouxa no pescoço dos dois. Eles poderiam tirá-la, se percebessem."),
    at(48, 10, "O pentagrama invertido", "Com a ponta para baixo, mostra a matéria acima do espírito: o desejo no comando."),
    at(88, 61, "A tocha", "Virada para baixo, acende a cauda do homem. É a paixão que queima em vez de iluminar."),
    at(16, 18, "A mão aberta", "Imita ao contrário a bênção do Hierofante. Compare as duas cartas."),
  ],
  // A Torre
  [
    at(80, 11, "O raio", "A verdade que chega de repente. Em um segundo, clareia tudo."),
    at(27, 11, "A coroa que cai", "O orgulho e as certezas do alto são os primeiros a ir embora."),
    at(77, 62, "Os que caem", "Perdem o lugar que parecia seguro. A queda também os tira de uma prisão sem portas."),
    at(47, 78, "A rocha", "A base continua de pé. É sobre ela que se constrói de novo."),
  ],
  // A Estrela
  [
    at(51, 18, "A grande estrela", "Oito pontas, com sete estrelas menores em volta. É o guia de quem atravessa a noite."),
    at(23, 63, "O jarro sobre o lago", "A água volta ao lago: cuidar da emoção, da memória e do que se sente."),
    at(87, 50, "O jarro sobre a terra", "A água corre pelo chão e o fertiliza. Esperança também é gesto prático."),
    at(84, 30, "A ave na árvore", "Costuma ser vista como um íbis, ave de Thoth, deus egípcio da escrita. É o pensamento pousado, em paz."),
  ],
  // A Lua
  [
    at(39, 63, "O cão", "O lado domesticado, que conhece a casa e as regras."),
    at(71, 60, "O lobo", "O lado selvagem. Os dois uivam para a mesma lua, e os dois moram em nós."),
    at(45, 80, "O lagostim", "Sai do fundo da água: medos e lembranças que sobem à superfície à noite."),
    at(86, 42, "As torres", "Marcam a fronteira do conhecido. O caminho passa entre elas e segue."),
  ],
  // O Sol
  [
    at(48, 20, "O sol", "Tem rosto e olha de frente. Nada fica escondido debaixo dele."),
    at(37, 57, "A criança", "Nua e de braços abertos, cavalga sem medo. É a alegria de quem não precisa provar nada."),
    at(25, 45, "Os girassóis", "Estão voltados para a criança, e não para o sol. A luz agora vem dela."),
    at(11, 65, "O muro", "Ficou para trás, com os limites e as proteções que já não são necessários."),
  ],
  // O Julgamento
  [
    at(58, 40, "A trombeta", "O chamado que acorda. Costuma vir como uma vontade que insiste em voltar."),
    at(39, 43, "A bandeira", "Uma cruz vermelha sobre branco, encontro de caminhos. Aqui o passado e o futuro se cruzam."),
    at(48, 77, "Os que se levantam", "Abrem os braços sem vergonha. Despertar é aceitar ser visto por inteiro."),
    at(29, 54, "O mar e as montanhas", "Ao fundo, a água marca a travessia que falta entre a vida antiga e a nova."),
  ],
  // O Mundo
  [
    at(13, 45, "A guirlanda", "Um círculo de folhas que se fecha. Vitória, ciclo completo e porta para o próximo."),
    at(75, 44, "Os dois bastões", "O Mago tinha um. Agora são dois: o que se busca e o que se realiza estão em equilíbrio."),
    at(47, 26, "A dançarina", "Está em movimento mesmo no fim. A plenitude dança, não fica parada."),
    at(84, 80, "Os quatro seres", "Humano, águia, touro e leão, os mesmos da Roda. Já não estudam: olham de frente."),
  ],
];
