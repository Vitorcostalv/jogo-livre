const classes = [
  // nome, cor, vida, alcance, intervalo, técnica, ápice, efeito
  [
    'Sentinela',
    '#67c7ee',
    170,
    98,
    0.52,
    'Muralha',
    'Bastião',
    'Bloqueia ataques e provoca uma onda de choque.',
  ],
  [
    'Patrulheira',
    '#95da80',
    112,
    310,
    0.46,
    'Flecha tripla',
    'Chuva de aço',
    'Perfura uma linha de inimigos com três flechas.',
  ],
  [
    'Arcanista',
    '#bc95ff',
    92,
    275,
    0.68,
    'Singularidade',
    'Supernova',
    'Atrai adversários para uma explosão.',
  ],
  [
    'Duelista',
    '#ff776c',
    120,
    82,
    0.31,
    'Corte veloz',
    'Dança rubra',
    'Salta até o alvo e desfere cortes rápidos.',
  ],
  [
    'Oráculo',
    '#ffdf8c',
    105,
    235,
    0.63,
    'Bálsamo',
    'Ressurreição',
    'Cura a equipe e queima inimigos próximos.',
  ],
  [
    'Druida',
    '#63e7bc',
    125,
    205,
    0.61,
    'Raízes',
    'Bosque antigo',
    'Imobiliza e envenena os oponentes.',
  ],
  [
    'Bárbaro',
    '#ff9853',
    155,
    105,
    0.76,
    'Redemoinho',
    'Fúria ancestral',
    'Ataca em círculo e recupera vida por acerto.',
  ],
  [
    'Bruxa',
    '#ed8bc7',
    100,
    255,
    0.56,
    'Maldição',
    'Eclipse',
    'Drena a vida dos alvos amaldiçoados.',
  ],
  [
    'Lanceiro',
    '#bbd3ed',
    140,
    156,
    0.49,
    'Investida',
    'Falange',
    'Avança e empurra inimigos pelo caminho.',
  ],
]
const cast = [
  [
    'Lia',
    1,
    true,
    'O mapa sem norte',
    'Fui eu que desenhei as rotas dos cobradores. Disseram que iam levar trigo. Levaram gente.',
    'As marcas no verso são do meu irmão. Ele deixou uma trilha para que as famílias pudessem voltar.',
    'Hoje apaguei a última rota de cobrança. Amanhã abro uma escola de cartografia.',
    'Guardei um canto do mapa para nós dois. Pode escolher até uma ilha que não existe.',
    'Ainda me perco um pouco quando você sorri.',
  ],
  [
    'Bento',
    0,
    false,
    'O nome na pedra',
    'A lápide do meu pai está vazia. O palácio apagou o nome de quem se recusou a lutar.',
    'Encontrei o cinzel dele na muralha. Vê as iniciais nos tijolos? Ele gravou os nomes por dentro.',
    'Derrubamos uma fileira. As crianças já sabem de cor o nome de cada pedreiro.',
  ],
  [
    'Íris',
    4,
    true,
    'Dois pulsos',
    'Ouço dois corações dentro desta concha. Um é meu. O outro parou no dia da inundação.',
    'O segundo pulso é da parteira. Ela bate nas tubulações desde que o bairro afundou.',
    'Tiramos sete pessoas do poço. A parteira me fez prometer que vou descansar de vez em quando.',
    'Senta aqui. Pela primeira vez quero ouvir um coração só por gostar de quem está perto.',
    'Deixei chá na janela. Vem ver o sol nascer comigo.',
  ],
  [
    'Cael',
    8,
    true,
    'O desertor',
    'Fugi levando o estandarte. Enquanto ele estiver comigo, meu pelotão não pode ser chamado de volta.',
    'Minha capitã me achou. Também fugiu. Quer fazer uma vela com a bandeira e levar o povo pelo rio.',
    'O barco partiu. Guardei um pedaço do pano para costurar no meu casaco.',
    'Tenho medo de fincar raízes. Mas aqui, ao seu lado, até o silêncio parece casa.',
    'Vamos plantar uma árvore perto da porta? Quero ver até onde ela cresce.',
  ],
  [
    'Nara',
    7,
    true,
    'A ladra de vozes',
    'Vendi minha voz por um inverno quente. Esta que você ouve é emprestada de um corvo.',
    'O comprador canta na ópera real. Cada nota que ele erra me devolve uma palavra.',
    'Hoje cantei mal de propósito na praça inteira. Até o corvo pediu bis.',
    'Posso te contar um segredo com a minha voz? Eu me apaixonei por você.',
    'Acordei cantando de novo. Dessa vez você acompanhou dormindo.',
  ],
  [
    'Oto',
    6,
    false,
    'A última forja',
    'Fiz os pregos dos sinos. Cada badalada me custa uma noite de sono.',
    'A liga se desfaz no sal. Tenho um plano e uma dívida enorme com os pescadores.',
    'Derreti os pregos. Fiz anzóis. Acho que vou dormir bem hoje.',
  ],
  [
    'Sol',
    5,
    false,
    'Jardim de cinzas',
    'Minha avó deixou um saco de sementes que só germinam no calor de um incêndio.',
    'Achei terra quente perto dos fornos de vidro. A primeira folha nasceu azul.',
    'Há flores na estrada até onde a vista alcança. As abelhas chegaram antes do rei.',
  ],
  [
    'Ravi',
    3,
    true,
    'Terceiro ato',
    'O teatro fechou no meio de uma peça. O rei se reconheceu no vilão.',
    'O elenco se reúne nas ruínas. Precisamos de alguém para fazer o papel do mar. Basta sacudir um lençol!',
    'A peça acabou com o público no palco. O rei foi interpretado por uma cadeira vazia.',
    'Fora do palco eu sempre esqueço o que dizer. Posso segurar sua mão?',
    'Hoje é folga. Quero passar o dia inteiro com você.',
  ],
  [
    'Ema',
    2,
    false,
    'A estrela baixa',
    'Uma estrela caiu no quintal da minha mãe. Desde então, todas as bússolas apontam para casa.',
    'Não é estrela. É a agulha da primeira bússola real, incandescente há trezentos anos.',
    'Devolvi a agulha ao céu num balão. Agora todo viajante tem uma direção.',
  ],
]
const realms = [
  [
    'Valverde',
    'Palácio das Raízes',
    'Dama Silvestre',
    'Mata dos Sinos|Vau das Lontras|Pomar de Lume|Moinho Velho|Bosque das Viúvas|Jardins da Coroa',
    'Os sinos tocaram debaixo da terra. Na manhã seguinte, ninguém em Valverde lembrava o nome dos filhos.|A moleira grava nomes em cascas de maçã. Uma delas traz o seu, na letra de uma pessoa que você esqueceu.|Os coletores pesam as lembranças em sacos de farinha. O brasão real esconde um desenho de seis raízes.|Uma criança chama você de Faroleiro. Diz que já viu sua luz morrer cinco vezes.|Na clareira, a rainha cultiva árvores com rostos humanos. São os devedores do inverno passado.|A Dama Silvestre confessa que alimenta um farol com lembranças para manter o mar longe das aldeias.',
    'Abrir os arquivos às famílias|Guardar os nomes para reforçar o dique',
    'A floresta devolveu os nomes. Famílias inteiras aprenderam a construir barcos.',
    'O dique resistiu. A moleira passou a vida lendo as cascas de maçã para estranhos.',
  ],
  [
    'Salmar',
    'Paço da Maré',
    'Almirante de Vidro',
    'Porto das Redes|Salinas Azuis|Cais Submerso|Ilhas do Sino|Estaleiro Branco|Doca Imperial',
    'O mar recuou sozinho. Milhares de pegadas saem da água e terminam no cais.|O almirante manda prender quem sonha com chuva. A prisão fica num navio sem casco.|Sob o cais há uma réplica do seu quarto. O calendário marca amanhã.|Pescadores vendem garrafas com a voz da maré. Ao abrir uma delas, você ouve sua própria ordem de evacuação.|A frota foi feita para transportar um palácio inteiro. Não há convés para o povo.|O almirante se parte em reflexos. Cada um mostra o mar subindo de uma maneira diferente.',
    'Dar a frota aos pescadores|Levar os arquivos pelo mar',
    'Os barcos viraram casas flutuantes e o cais virou praça.',
    'Os arquivos salvaram a história de Salmar. Seus moradores se espalharam pela costa.',
  ],
  [
    'Candeia',
    'Alcácer de Cobre',
    'Ferreiro Solar',
    'Dunas Rubras|Trilho do Sal|Poços de Bronze|Arena Partida|Forja do Meio-dia|Terraço de Cobre',
    'Em Candeia, o sol se põe três vezes por dia. Cada poente rouba uma hora de quem trabalha.|Um maquinista sem idade aponta para o trilho. Ele dá voltas em torno da mesma tarde.|Os poços têm engrenagens no lugar de água. Uma inscrição indica a oficina onde nasceu o farol.|O campeão da arena já perdeu a mesma luta seiscentas vezes. Hoje ele larga a espada.|O Ferreiro fundiu os relógios da cidade para fabricar um minuto em que ninguém morreria.|O minuto está preso em seu martelo. Do outro lado do metal, uma multidão aguarda a próxima respiração.',
    'Devolver o tempo aos mineiros|Salvar o minuto para a enchente',
    'Os mineiros envelheceram juntos, livres para escolher seus dias.',
    'Na hora da enchente coube mais um minuto. Foi o bastante para evacuar a arena.',
  ],
  [
    'Nevária',
    'Torre de Alabastro',
    'Regente do Gelo',
    'Pinhal Mudo|Lago das Agulhas|Refúgio do Norte|Mosteiro Azul|Ponte de Geada|Escada Lunar',
    'A neve cai para cima. Cada floco carrega uma frase que alguém nunca teve coragem de dizer.|No fundo do lago, um sino bate em sincronia com seu pulso.|Os monges reconhecem a sua lâmpada. A primeira guardiã deixou uma carta dentro dela.|A carta é sua. Você pediu para esquecer o caminho até o farol depois de cada inundação.|A regente mantém sua memória congelada. Para reavê-la você precisa atravessar a ponte onde perdeu a irmã.|Sob o gelo há seis versões daquela noite. Em todas, sua irmã escolhe ficar na torre.',
    'Mostrar as seis noites ao povo|Manter as cartas em segredo',
    'O mosteiro virou uma escola de navegadores que estudam o passado.',
    'A regente perdeu o trono. As cartas ficaram sob a guarda dos monges.',
  ],
  [
    'Amaranto',
    'Corte das Máscaras',
    'Príncipe Oco',
    'Charco das Velas|Teatro Afogado|Vila de Seda|Arquivo das Sombras|Labirinto Lilás|Salão de Espelhos',
    'Toda pessoa em Amaranto usa uma máscara com o rosto de alguém que perdeu.|Uma atriz representa sua irmã. Ela conhece até o apelido que vocês davam à lua.|O príncipe compra rostos para construir um herdeiro que todos reconheçam.|O registro de nascimentos lista o príncipe como uma cidade inteira. As máscaras compartilham uma mente.|Sua irmã fala por mil bocas. Ela pede que você apague a luz, mesmo que o mar volte.|Sem máscara, o príncipe tem medo de ficar sozinho. O coro espera sua decisão.',
    'Separar as vozes|Preservar o coro',
    'As pessoas reaprenderam a conversar. A primeira assembleia durou onze dias.',
    'O coro canta a cada cheia e conduz pelo ouvido quem perdeu a visão.',
  ],
  [
    'Aurora',
    'Palácio do Horizonte',
    'A Última Faroleira',
    'Várzea de Ouro|Cidade Invertida|Aqueduto|Sepulcro dos Reis|Círculo do Sol|Farol das Seis Águas',
    'A capital pende do céu por correntes. Bem abaixo, o oceano começa a subir.|As ruas repetem o dia em que vocês acenderam a lâmpada pela primeira vez.|A água desviada dos cinco reinos corre sob o trono. Aqui a enchente já aconteceu.|Os reis nunca foram enterrados. Seus nomes são as senhas que mantêm as correntes presas.|Você se lembra. O farol afunda uma cidade para salvar as outras e faz o mundo esquecer.|Sua irmã guarda a lente. Ela lutou por séculos para que você pudesse chegar até aqui e escolher uma última vez.',
    'Apagar o farol e repartir as águas|Assumir a vigília na torre',
    'A luz se apagou. Seis rios atravessaram as fronteiras. Sua irmã desceu a escada e pisou na areia pela primeira vez em séculos.',
    'Você virou a luz para o céu. Do alto, guiou as cidades flutuantes até terra firme. Sua irmã assumiu o turno da manhã.',
  ],
]
const sites = [
  'Atalaia',
  'Cripta',
  'Pátio',
  'Bastião',
  'Santuário',
  'Fortaleza',
]
const tasks = [
  'Destrua os cristais',
  'Liberte os cativos',
  'Defenda os círculos',
  'Elimine as patrulhas',
  'Acenda os selos em ordem',
  'Derrote a guarda',
]
const captains = [
  'O Lenhador',
  'Tubarão de Sal',
  'Carrasco de Bronze',
  'Vigia Branco',
  'Marionetista',
  'Guardião do Sol',
]
const foes = [
  'Saqueador',
  'Arqueira',
  'Bruto',
  'Ocultista',
  'Lobo de guerra',
  'Curandeiro',
]
function mission(n) {
  const r = Math.floor(n / 36) % 6,
    ch = Math.floor(n / 6) % 6,
    k = n % 6,
    land = realms[r]
  return {
    r,
    ch,
    k,
    land,
    area: land[3].split('|')[ch],
    story: land[4].split('|')[ch],
    type: k === 5 ? 5 : (k + ch + r) % 5,
    title: n % 36 === 35 ? land[1] : sites[k] + ' • ' + land[3].split('|')[ch],
    boss: n % 36 === 35 ? land[2] : captains[r],
  }
}
const conditions = [
  ['Espinheiros', 'No escuro, raízes surgem onde você pisou.'],
  ['Maré alta', 'Uma onda de ressaca percorre o campo na horizontal.'],
  ['Chuva de brasas', 'Três brasas caem perto de você.'],
  ['Gelo fino', 'O gelo quebra em torno do grupo.'],
  ['Miragens', 'Sombras copiam sua posição e atacam em cruz.'],
  ['Aurora', 'Dois feixes varrem o campo a partir do centro.'],
]
const tips = [
  'Aproxime-se das pedras roxas e ataque.',
  'Entre nos três círculos marcados SOS.',
  'Passe cinco segundos em cada zona sem inimigos dentro.',
  'Procure os sobreviventes nos cantos do mapa.',
  'Entre nos círculos 1, 2 e 3 nessa ordem.',
  'Na última onda, desvie da técnica do comandante.',
]
const stages = ['Estrada', 'Portão', 'Passagem', 'Ponte', 'Muralha', 'Cidadela']
const special = [
  'Escudo de espinhos',
  'Flecha de neblina',
  'Relâmpago encadeado',
  'Passo fantasma',
  'Luz sagrada',
  'Semente da vida',
  'Sede de batalha',
  'Pacto de sangue',
  'Ponta de aço',
]
const bonus = [
  'Reflete parte do dano recebido',
  'Chance de imobilizar com flechas',
  'Ataques saltam a um segundo alvo',
  'Esquiva restaura vida',
  'Abates curam todo o grupo',
  'Ervas coletadas curam o grupo',
  'Dano maior abaixo de meia vida',
  'Recupera vida ao atacar',
  'Aumenta o alcance da lança',
]
const wardens = [
  [
    'Vera, a Sineira',
    'Gêmeas do Vau',
    'Capitão Pomo',
    'O Moleiro Cego',
    'Mãe das Viúvas',
    'O Lenhador',
  ],
  [
    'Timoneiro Raso',
    'Salineira',
    'Baleia de Ferro',
    'Corsário Mudo',
    'Mestre da Quilha',
    'Tubarão de Sal',
  ],
  [
    'Leão das Dunas',
    'O Maquinista',
    'Guardiã dos Poços',
    'Invicto',
    'O Fundidor',
    'Carrasco de Bronze',
  ],
  [
    'Loba Boreal',
    'Pescador de Ecos',
    'General do Norte',
    'Abade Azul',
    'Noiva de Gelo',
    'Vigia Branco',
  ],
  [
    'Luz Errante',
    'Primeira Atriz',
    'Tecelão',
    'Escriba Negro',
    'O Labirinto',
    'Marionetista',
  ],
  [
    'Pastor de Sóis',
    'Relojoeiro',
    'Domador de Rios',
    'Último Rei',
    'Juiz da Luz',
    'Guardião do Sol',
  ],
]
const traits = [
  'Restaura aliados a cada ataque',
  'Invoca dois lobos ao perder metade da vida',
  'Deixa uma explosão ao cair',
  'Muda de lugar ao entrar em fúria',
  'Atrai o grupo quando ataca',
  'Ganha uma segunda barra de vida menor',
]
const reports = [
  'Uma corda atravessa o chão da capela.|O sino está enterrado de boca para cima.|Há uma cama pequena dentro dele.|Na madeira, alguém riscou uma lista de aniversários.|Vera reconhece a letra da filha, mas não seu rosto.|O último aniversário é amanhã. Vera segue vocês até o vau.',
  'O rio carrega fatias de maçã contra a corrente.|Uma lontra traz uma fita bordada.|As gêmeas usam uma fita igual para não se perder.|A guarda separa irmãos na entrada da balsa.|Você troca os registros das duas e abre a corrente.|No pomar, as gêmeas se apresentam uma à outra pela segunda vez.',
  'As árvores carregam etiquetas de preço.|Cada fruto vale uma tarde de infância.|No barracão há um tonel reservado à coroa.|O capitão oferece sua primeira lembrança por um punhado de sal.|Você morde uma maçã e vê uma garota segurando uma lâmpada.|O gosto some depressa. Fica o cheiro de farinha.',
  'A roda do moinho gira sem vento.|Um saco de farinha sussurra seu nome.|A moleira mostra um fundo falso na balança.|O peso real não mede grãos. Mede anos.|O moleiro cobriu os olhos para nunca reconhecer as vítimas.|Vocês travam a roda com a haste de uma lança. O bosque inteiro suspira.',
  'As viúvas armam mesas para quem não voltou.|Cada cadeira vazia tem raízes.|Uma criança chama a maior árvore de avô.|A seiva forma um caminho até o jardim.|A velha guardiã desamarra as cadeiras e prepara a fuga.|Uma árvore levanta do chão e segue a criança.',
  'O jardineiro afia uma tesoura de prata.|Raízes grossas passam sob a sala de audiências.|Uma delas envolve a maquete de uma cidade inundada.|Um corte pequeno e a maquete começa a encher.|O Lenhador solta o machado. Ele também tem filhos no jardim.|A rainha ergue a última raiz sobre o seu pescoço.',
  'As redes voltaram cheias de sapatos secos.|Ninguém na vila reconhece os donos.|Uma velha pede o menor par e começa a chorar.|O timoneiro proíbe os barcos de buscar sobreviventes.|O mar devolve uma carta com a data de amanhã.|Vocês roubam um barco. A bússola aponta para as salinas.',
  'O chão de sal estala como vidro.|A salineira recolhe travesseiros em vez de impostos.|Num deles ainda chove.|O livro da prisão lista pessoas que não acordaram.|Uma porta desenhada no sal abre para o mar.|Do outro lado, os presos sonham juntos com uma rua.',
  'As casas submersas estão cheias de ar.|Um relógio afogado toca treze vezes.|Você encontra sua lâmpada sobre uma mesa.|A cópia contém uma gota do oceano.|Uma voz feminina pede que você não a quebre.|O cais fica seco. Agora há duas lâmpadas e uma só sombra.',
  'O barqueiro aceita uma memória como passagem.|Você paga com o gosto da maçã.|No mercado, uma voz engarrafada pede socorro.|Ao soltar a rolha, o vento derruba três sentinelas.|O corsário abre a boca e só sai água.|A voz volta ao dono. Ele indica o estaleiro.',
  'O casco de um navio ocupa a cidade inteira.|As tábuas trazem nomes de bairros.|A quilha foi feita com as portas das escolas.|Na planta do convés não cabe um berço.|A engenheira desenha uma dobra que multiplica os botes.|Os carpinteiros viram a noite serrando os camarotes reais.',
  'O salão flutua sobre uma única âncora.|Cada espelho mostra uma cidade distinta.|O almirante escolheu salvar a que tem mais ouro.|Um reflexo seu arrebenta a corrente.|Você imita o gesto. A doca se desprende.|O mar sobe pela escada de honra.',
  'O primeiro sol cozinha o pão.|O segundo queima a colheita.|O terceiro não faz sombra.|Uma menina conta os poentes em pedrinhas.|Seu bolso tem mais pedras do que dias de vida.|O rugido de um trem marca o quarto amanhecer.',
  'O bilhete do maquinista nunca vence.|Os passageiros mastigam a mesma refeição sem parar.|Uma mulher reconhece você de outra volta.|Ela guardou um prego solto no caminho.|Você tira o prego. Os trilhos se abrem como um livro.|Na página seguinte há uma planta do poço.',
  'Um balde sobe com dentes de cobre.|O capataz distribui segundos em envelopes.|Um mineiro gastou a semana para abraçar a mãe.|A guardiã quer comprar uma hora de chuva.|Você prende o cabo na engrenagem maior.|Água limpa jorra pela primeira vez em doze anos.',
  'Na arena, o público aplaude antes do golpe.|O campeão sabe onde vai cair.|Você risca um novo limite na areia.|Ele pisa do lado de fora e sorri.|As arquibancadas exigem um substituto.|O campeão derruba o portão e convida a plateia a sair.',
  'O metal derretido reflete um céu noturno.|Cada faísca é um segundo esquecido.|O Fundidor conserva uma tarde num frasco.|É a última tarde em que sua filha esteve viva.|Ele abre o frasco para vocês atravessarem o fogo.|A menina acena da janela até o metal esfriar.',
  'Relógios sem ponteiros cobrem o teto.|O Ferreiro bate o martelo no ritmo do seu coração.|Você segura o fôlego. O martelo para.|Há alguém respirando do lado de dentro.|Um golpe de volta abre uma rachadura no bronze.|Uma multidão inteira pede para sair.',
  'O pinhal guarda as últimas palavras de cada viajante.|Uma loba acompanha vocês sem deixar pegadas.|No pelo há pedaços de papel.|São pedidos de desculpa nunca enviados.|Uma carta traz seu nome de infância.|O envelope está molhado por dentro.',
  'O lago canta por baixo das botas.|Uma agulha de gelo aponta para o fundo.|O pescador oferece um anzol feito de som.|Vocês puxam uma nota grave e longa.|O sino emerge coberto de brasões.|Na borda está gravado o caminho do refúgio.',
  'O general ordena que ninguém acenda tochas.|Os refugiados reconhecem o desenho da sua luz.|Uma monja pede licença para desmontar a alça.|Dentro há um rolo fino de papel.|A tinta só aparece perto do fogo.|Vocês queimam a bandeira do general para ler.',
  'A carta começa com uma piada que você esqueceu.|A segunda linha ensina a desligar o farol.|A terceira pede que você destrua a segunda.|O abade guardou outras cinco cópias.|Em cada uma, a letra treme um pouco mais.|Você guarda todas. Uma decisão tão grande merece testemunhas.',
  'A ponte não alcança a outra margem.|A noiva diz que falta uma promessa.|Você promete voltar com sua irmã.|O gelo cresce um passo de cada vez.|Perto do fim, a voz dela responde que não quer voltar.|Você promete ouvir. A ponte termina.',
  'A escada tem seis degraus e demora anos.|Na primeira noite você fugiu.|Na segunda, tentou tomar o lugar dela.|Nas três seguintes vocês discutiram até o amanhecer.|Na sexta, você pediu a própria memória como resgate.|A regente oferece uma sétima noite.',
  'Velas ardem sob a água escura.|A chama projeta rostos na neblina.|Um vendedor oferece a máscara da sua mãe.|A voz é perfeita. A risada está errada.|Você devolve a máscara e segue a música.|Há um palco montado no meio do charco.',
  'A peça começa no dia da primeira enchente.|A atriz veste o casaco da sua irmã.|Ela interrompe a cena para olhar você.|A plateia repete seu nome em coro.|Uma criança sopra a próxima fala do fosso.|A atriz entrega o roteiro. As últimas páginas estão em branco.',
  'Cada máscara consome um metro de seda.|O tear trabalha sozinho durante a noite.|Há fios presos aos pulsos dos moradores.|O tecelão afirma que cortar um fio dói em todos.|Você afrouxa os nós com vapor.|Pela primeira vez, alguém conta uma piada que os outros ainda não conhecem.',
  'O escrivão pede o nome de toda a sua família.|Uma gaveta se abre antes da resposta.|Dentro há uma certidão do tamanho de uma vela.|Assinam o documento todos os moradores da capital.|O príncipe nasceu no mesmo dia em que fecharam os portões.|A certidão dobra sozinha e vira uma máscara.',
  'O labirinto muda quando alguém mente.|Você diz que não tem medo. O corredor se fecha.|Você admite que sente saudade. Abre-se uma janela.|Mil rostos se inclinam do outro lado.|Sua irmã pede que você pare de tentar salvá-la.|Você diz que vai tentar entender. As paredes caem.',
  'O príncipe recebe vocês sem escolta.|Cada espelho tem um súdito atrás do vidro.|O primeiro estilhaço liberta uma gargalhada.|O segundo devolve um grito.|O príncipe pede um instante para ouvir a própria voz.|O salão se cala. Agora cabe a ele pedir ajuda.',
  'Na várzea, o trigo cresce de cabeça para baixo.|O pastor prende pequenos sóis em gaiolas.|Cada gaiola sustenta uma casa nas alturas.|Um menino solta a sua para visitar a terra.|A casa pousa sem quebrar um único prato.|Vocês sobem pela corrente vazia.',
  'O mercado vende as notícias de séculos atrás.|Um jornaleiro anuncia o primeiro teste do farol.|Na gravura, você segura a tesoura da inauguração.|O relojoeiro mostra o verso da página.|É uma lista de cidades que seriam sacrificadas.|Aurora aparece em primeiro lugar.',
  'Cinco canais se encontram sob o trono.|O sexto está tapado com pedras de túmulos.|As comportas têm seis fechaduras.|A água desenha nomes quando toca o metal.|Falta a assinatura do primeiro rei.|Uma escada de serviço desce ao sepulcro.',
  'Os caixões guardam coroas vazias.|Cada coroa murmura uma senha.|O último rei vive escondido entre os mortos.|Ele desistiu da imortalidade no dia em que esqueceu a esposa.|Você promete guardar o nome dela.|O rei abre a mão e entrega a última chave.',
  'As correntes soltas desenham um sol no chão.|O juiz cobra uma lembrança pela entrada.|Você oferece a primeira noite na ponte.|Ele recusa. Essa lembrança também pertence à sua irmã.|Vocês oferecem o medo de voltar para casa.|O juiz abre o portão e segue vocês de longe.',
  'O farol cheira a maçã e sal.|Há dois pratos postos no último degrau.|Sua irmã esperou para jantar em todas as seis noites.|Vocês dividem o pão em silêncio.|Ela acende a lâmpada e pede que você lute pela sua escolha.|A lente racha. Pela primeira vez vocês veem o mesmo amanhecer.',
].map((t) => t.split('|'))
function discovery(n) {
  return reports[Math.floor(n / 6)][n % 6]
}
const outings = {
  0: [
    'Lia desdobra um mapa em branco. Vocês caminham até o rio, dão nomes às pedras e marcam o primeiro lugar só de vocês.',
    'No alto do moinho, Lia põe sua mão sobre a dela. Juntos vocês traçam uma pequena casa perto da água.',
  ],
  2: [
    'Íris guarda a bolsa de remédios e tira os sapatos. Vocês passam a tarde procurando conchas que não façam barulho.',
    'Uma chuva fina prende vocês na varanda. Íris adormece no seu ombro com a xícara ainda quente.',
  ],
  3: [
    'Cael ensina a dobrar um barco de papel. O dele afunda primeiro. Vocês entram na água até os joelhos para resgatá-lo.',
    'Na feira de inverno, Cael compra dois botões iguais e costura um em cada casaco.',
  ],
  4: [
    'Nara convida você para um recital vazio. Na terceira nota o corvo invade o palco e vocês caem na risada.',
    'Vocês deixam duas lanternas na água. Quando elas se encostam, Nara aperta sua mão.',
  ],
  7: [
    'Ravi improvisa uma peça para duas pessoas. O figurino é um único lençol e o público, um gato sonolento.',
    'O teatro fecha. Vocês ficam no palco ensaiando uma dança até que o vigia peça, com toda gentileza, para ir dormir.',
  ],
}
const domestic = [
  [
    'Acordar cedo',
    'Vocês preparam o café sem pressa. Pela janela entra o cheiro de chuva e pão assado.',
  ],
  [
    'Cozinhar juntos',
    'Uma panela, duas colheres e uma pequena discussão sobre a quantidade certa de sal. O jantar dura até a lua aparecer.',
  ],
  [
    'Ler na varanda',
    'Vocês alternam a leitura de uma velha história de viajantes. Na metade do livro, a leitura vira conversa.',
  ],
  [
    'Acender a lareira',
    'O fogo estala baixo. Vocês ficam abraçados no tapete até o último pedaço de lenha virar brasa.',
  ],
]
const keepsakes = [
  'Mapa de casca',
  'Cinzel de família',
  'Concha de Íris',
  'Retalho azul',
  'Pena de corvo',
  'Anzol de bronze',
  'Flor de cinza',
  'Bilhete de estreia',
  'Agulha celeste',
]
const personal = [
  [
    'Uma seta no tronco aponta para um acampamento abandonado. Lia encontra o primeiro caderno de rotas do irmão.',
    'Esconder o caderno na escola',
    'Entregar às famílias',
  ],
  [
    'Um guarda aposentado reconhece o cinzel de Bento. Ele quer ajudar a reerguer o memorial.',
    'Abrir a oficina aos antigos guardas',
    'Ensinar as crianças a gravar pedra',
  ],
  [
    'A parteira envia uma carta. Estão abrindo uma enfermaria à beira do cais.',
    'Levar remédios para o cais',
    'Formar uma equipe de parteiras',
  ],
  [
    'O barco do pelotão voltou com uma vela rasgada e um convite.',
    'Aceitar uma última travessia',
    'Oferecer abrigo aos navegantes',
  ],
  [
    'O corvo pousa no púlpito com o contrato de Nara no bico.',
    'Rasgar o contrato em público',
    'Guardar como prova para o tribunal',
  ],
  [
    'Oto encontra os sinos restantes enterrados perto da praça.',
    'Fundir ferramentas para os pomares',
    'Criar uma sineta para cada barco',
  ],
  [
    'Os botões azuis floresceram no caminho das caravanas.',
    'Distribuir sementes aos viajantes',
    'Criar um jardim aberto ao povo',
  ],
  [
    'A companhia de teatro pede um novo cenário.',
    'Construir um palco flutuante',
    'Levar a peça para as vilas',
  ],
  [
    'A mãe de Ema envia a primeira carta de navegação feita com as novas estrelas.',
    'Dar uma cópia a cada porto',
    'Abrir um observatório na vila',
  ],
]
const vows = [
  'Você me chama de monstro. Eu também chamava a rainha anterior assim. Depois precisei escolher qual aldeia iria afundar.',
  'Olhe bem para os espelhos. Em qual desses mares você teria coragem de lançar seu próprio barco?',
  'Eu só pedi mais um minuto. Quem teria dito não a uma coisa tão pequena?',
  'Você me pediu que guardasse suas noites aqui. Nem mesmo a sua voz me faria abrir a porta de novo.',
  'Se eu soltar essas vozes agora, qual delas ainda vai chamar pelo meu nome?',
  'Trouxe pão para nós dois. Antes de comer, preciso saber se desta vez você vai ficar até o fim.',
]

// Viajantes que podem ser encontrados explorando os reinos.
cast.push(
  [
    'Dália',
    0,
    true,
    'As nove pontes',
    'Eu cobrava o pedágio em nove pontes. Um dia a água levou oito, e o capitão mandou cobrar nove vezes na última.',
    'Desmontei a guarita para fazer uma balsa. O capitão foi o primeiro a subir nela, escondido sob uma capa de lona.',
    'Construímos uma ponte sem cancela. Na entrada gravei o nome de cada pessoa que ajudou a levantar as vigas.',
    'Uma noite inteira sem vigília e eu ainda quero ficar acordada. Fica aqui comigo?',
    'A ponte range quando o vento vira. Gosto de ouvir esse som ao seu lado.',
  ],
  [
    'Juno',
    1,
    false,
    'Três pegadas',
    'Caço uma loba de três patas desde que minha filha desapareceu na serra.',
    'A loba não arrastava uma presa. Puxava um trenó. Achei o cachecol da minha filha amarrado nele.',
    'Encontrei as duas no abrigo. A menina tem agora uma companheira e eu passei de caçador a cozinheiro de lobos.',
  ],
  [
    'Samir',
    2,
    true,
    'O céu no bolso',
    'Aprendi a guardar uma tempestade numa garrafa. Devia ter aprendido a tirá-la antes de vender a primeira.',
    'Um rapaz abriu a tampa no deserto. Hoje o oásis não para de crescer e a areia começou a afundar.',
    'Fizemos canais até as hortas. Pela primeira vez minha família colheu melões no verão.',
    'Guardei um céu estrelado para a nossa noite. Posso abrir?',
    'Não tem feitiço aqui. Essas estrelas são todas nossas.',
  ],
  [
    'Rosa',
    3,
    true,
    'A dança das facas',
    'Eu e minha irmã nos apresentávamos na feira. Ela sumiu antes do último número e todo mundo achou que fazia parte.',
    'Reconheci o desenho dela nos cartazes da rebelião. Escondeu a hora e o lugar do encontro no padrão das flores.',
    'Ontem dividimos o palco de novo. Desta vez, ao cair o pano, ficamos as duas para ouvir os aplausos.',
    'Agora que o público foi embora, quero dançar com você sem precisar contar os passos.',
    'Deixei uma rosa no seu livro. Marquei a página daquele beijo.',
  ],
  [
    'Ansel',
    4,
    false,
    'A botica vazia',
    'Fiquei conhecido por curar febres. A verdade é que a água do poço de cima era limpa.',
    'O dono do poço descobriu e pôs uma grade na entrada. Estamos cavando do lado de fora.',
    'A praça tem uma fonte. Fechei a botica e abri uma escola de encanadores.',
  ],
  [
    'Téo',
    5,
    false,
    'O sono do urso',
    'Meu mestre virou urso no outono. Era para ter voltado na primavera.',
    'O encontrei ensinando dois filhotes a pescar. Levantou uma pata pedindo mais um ano.',
    'Hoje os três vieram comer minhas frutas. Acho que consigo administrar o bosque sozinho.',
  ],
  [
    'Maíra',
    6,
    true,
    'Olho da tormenta',
    'Perdi um olho no primeiro naufrágio e o navio no segundo. Agora os marinheiros querem que eu volte ao leme.',
    'Achei meu velho diário na praia. As correntes mudam de sentido a cada badalada do farol.',
    'Fizemos a travessia sem perder um remo. Escrevi meu nome na proa e os nomes dos mortos na vela.',
    'Algumas viagens começam em terra firme. A minha começou quando você sentou ao meu lado.',
    'Hoje a maré ajuda. Vou buscar peixe para o jantar.',
  ],
  [
    'Silas',
    7,
    true,
    'O pássaro de tinta',
    'Meus desenhos ganham vida até a tinta secar. Fiz uma andorinha e ela nunca voltou.',
    'Toda noite chove sobre a mesma janela. A andorinha encontrou um jeito de continuar viva.',
    'Abri o tinteiro à beira do lago. Há um bando inteiro voando sobre os juncos.',
    'Posso desenhar nós dois? Desta vez vou usar carvão. Quero que a lembrança fique.',
    'Tem tinta no seu nariz. Vem cá, deixa eu limpar.',
  ],
  [
    'Yuna',
    8,
    true,
    'A lança partida',
    'Minha lança foi feita com duas metades. Uma era da guarda, a outra de quem tentou derrubar os portões.',
    'Descobri que os dois soldados eram meus avós. Guardaram a história em lados opostos de uma tapeçaria.',
    'Costurei as duas partes no estandarte da vila. Nunca vi tanta gente chorar por um pedaço de pano.',
    'Você é a primeira pessoa diante de quem eu consigo largar a guarda.',
    'Hoje eu fico com a louça se você cuidar da sobremesa.',
  ],
)
Object.assign(outings, {
  9: [
    'Vocês atravessam a nova ponte de mãos dadas. Dália insiste que a vista é melhor no meio.',
    'Dália te ensina a dar um nó de marinheiro. Quando você acerta, ela beija sua mão.',
  ],
  11: [
    'Samir desenha constelações no vapor da janela. A última tem seu nome.',
    'Vocês se escondem da chuva na mesma tenda. Samir admite que esqueceu como parar a tempestade.',
  ],
  12: [
    'Rosa rouba uma maçã do seu bolso e devolve duas.',
    'Vocês treinam uma valsa num piso que range e riem toda vez que ele marca o tempo errado.',
  ],
  15: [
    'Maíra te leva até a proa de um navio encalhado para assistir ao pôr do sol.',
    'Vocês trocam bilhetes em garrafas amarradas ao mesmo barbante.',
  ],
  16: [
    'Silas desenha um peixe na toalha. Vocês precisam correr para impedir que ele caia da mesa.',
    'Vocês pintam o mesmo céu em lados diferentes de uma folha fina. As estrelas se misturam.',
  ],
  17: [
    'Yuna convida você para conhecer o tear da avó. Levam a tarde inteira para terminar um lenço.',
    'Vocês dividem um guarda-chuva pequeno. Quando a chuva acaba, ninguém pensa em fechar.',
  ],
})
keepsakes.push(
  'Tábua da ponte',
  'Cachecol azul',
  'Estrela de vidro',
  'Rosa de pano',
  'Caneca da fonte',
  'Pote de mel',
  'Bússola da capitã',
  'Pena de tinta',
  'Lenço bordado',
)
personal.push(
  [
    'A ponte está pronta. Dália pergunta quem deve cuidar dela.',
    'Criar uma cooperativa',
    'Montar uma escola de carpintaria',
  ],
  [
    'Juno quer proteger as tocas durante o inverno.',
    'Demarcar uma reserva',
    'Treinar guardas florestais',
  ],
  [
    'O canal de Samir chegou à última duna.',
    'Plantar um pomar',
    'Abrir uma cisterna pública',
  ],
  [
    'Rosa tem dinheiro para mais uma estreia.',
    'Pagar a turnê das irmãs',
    'Financiar o teatro das crianças',
  ],
  [
    'A vila vizinha manda pedir ajuda.',
    'Enviar os aprendizes',
    'Emprestar as ferramentas',
  ],
  [
    'Téo recebeu dois filhotes perdidos.',
    'Procurar a família',
    'Criar um refúgio',
  ],
  [
    'Maíra oferece o leme por uma manhã.',
    'Tomar a rota das ilhas',
    'Buscar os barcos perdidos',
  ],
  [
    'Silas abre o último frasco de tinta.',
    'Ilustrar um livro',
    'Pintar o teto do abrigo',
  ],
  [
    'Yuna encontrou o tear dos avós.',
    'Tecer uma bandeira',
    'Fazer mantas para o inverno',
  ],
)

// Dois estilos ativos por classe, alternáveis no acampamento.
const arts = [
  [
    ['Égide', 'O grupo ganha proteção por 2 s.'],
    ['Martelo', 'Atordoa inimigos em volta e quebra a formação.'],
  ],
  [
    ['Armadilha', 'Prende e envenena inimigos junto ao alvo.'],
    ['Rajada', 'Dispara uma flecha em até cinco oponentes.'],
  ],
  [
    ['Cometa', 'Uma estrela cai no alvo após um breve aviso.'],
    ['Dobra', 'Troca de posição com o alvo e congela os inimigos.'],
  ],
  [
    ['Execução', 'Um golpe mais forte contra alvos feridos.'],
    ['Fumaça', 'Confunde inimigos e recarrega a esquiva.'],
  ],
  [
    ['Vigília', 'Restaura um aliado caído ou cura o mais ferido.'],
    ['Aurora', 'Três pulsos de luz curam e ferem em área.'],
  ],
  [
    ['Silveira', 'Raízes prendem os inimigos no campo.'],
    ['Primavera', 'O chão floresce e cura o grupo por seis pulsos.'],
  ],
  [
    ['Ruptura', 'Uma onda de impacto arremessa inimigos.'],
    ['Frenesi', 'Acelera ataques básicos por seis segundos.'],
  ],
  [
    ['Vínculo', 'Rouba vida de adversários próximos.'],
    ['Praga', 'A maldição contamina o grupo de inimigos.'],
  ],
  [
    ['Arpão', 'Puxa um adversário até você e o imobiliza.'],
    ['Muralha de aço', 'Protege a linha e empurra invasores.'],
  ],
]

// Acontecimentos regionais. Os moradores também decidem quando o grupo viaja.
const localNews = [
  [
    'O pomar se moveu',
    'Durante a noite, as raízes atravessaram a estrada. A moleira quer abrir uma passagem, mas os guardas temem perder a colheita.',
    'Construir um passadiço',
    'Colher antes de abrir a trilha',
    'As árvores tomaram a estrada. Uma caravana desviou pelo sul.',
  ],
  [
    'Farol apagado',
    'A luz do porto se apagou. Uma flotilha vem se aproximando no escuro. Um barqueiro pede ajuda.',
    'Enviar lampiões pela orla',
    'Alugar o último barco',
    'Os pescadores usaram a própria carga como sinal e perderam a mercadoria.',
  ],
  [
    'O sal da nascente',
    'Uma mina desabou e mudou o caminho da água. A guilda ofereceu uma recompensa por uma amostra rara.',
    'Levar água às casas',
    'Vender uma amostra à guilda',
    'O canal foi fechado. A aldeia distribuiu suas últimas reservas.',
  ],
  [
    'O inverno do cervo',
    'Os caçadores encontraram o último rebanho da estação junto às despensas. Dar passagem aos animais exige desmontar parte da cerca.',
    'Abrir um corredor',
    'Negociar com os caçadores',
    'Os guardas mantiveram a cerca e o rebanho migrou para o sul.',
  ],
  [
    'O baile dos ausentes',
    'A praça alagou e os atores estão sem palco. O príncipe quer comprar todas as máscaras para um baile em segredo.',
    'Montar o palco na estalagem',
    'Leiloar as máscaras',
    'Os atores foram embora. O teatro se transformou em abrigo.',
  ],
  [
    'A última lanterna',
    'Os moradores criaram uma lanterna para cada nome esquecido. A torre cobra um imposto pelo uso da luz.',
    'Dividir as lanternas',
    'Vender o projeto aos faroleiros',
    'As lanternas foram soltas de madrugada. O céu amanheceu dourado.',
  ],
]
const regionGift = [
  'Favo de Valverde',
  'Concha de Salmar',
  'Frasco de Candeia',
  'Manta de Nevária',
  'Máscara de Amaranto',
  'Medalha de Aurora',
]
const pilgrim = [
  [
    'O caminho do pomar',
    'Uma criança pede que leve um punhado de sementes até o porto, para que o cheiro de casa acompanhe os barcos.',
  ],
  [
    'Sinos no deserto',
    'Os pescadores querem trocar sal por cobre. Encontre a caravana em Candeia antes da próxima chuva.',
  ],
  [
    'A brasa azul',
    'A forja guardou uma brasa que não apaga. Leve-a ao abrigo na neve.',
  ],
  [
    'Penas no gelo',
    'Um pássaro perdido traz a cor do pântano nas penas. Leve sua mensagem aos atores de Amaranto.',
  ],
  [
    'Último aplauso',
    'A companhia preparou uma homenagem para a moleira. Entregue as máscaras no pomar de Valverde.',
  ],
  [
    'Despedida da torre',
    'Os faroleiros prepararam cartas de agradecimento às famílias de Salmar. Leve as últimas ao porto.',
  ],
]
const tacticsBook = [
  [
    'Porta-escudo',
    'Protege aliados a até 185 passos. Ataque o escudo, imobilize o guarda ou apare seu golpe.',
  ],
  [
    'Tecelã de ecos',
    'Chama uma cópia depois de quatro segundos. Imobilizá-la interrompe o chamado.',
  ],
  [
    'Artilheira',
    'Atira em linha. Cruze a marca de lado ou use G no momento do disparo.',
  ],
]

cast.push(
  [
    'Zaira',
    1,
    true,
    'A capitã sem porto',
    'Fiz um navio voar. Só esqueci de inventar uma âncora que funcionasse nas nuvens.',
    'Meu imediato usa tempestades como amarras. Encontrei uma delas presa à torre de uma igreja.',
    'Aterrissamos no campanário. Agora o navio entrega cartas nas aldeias que perderam as pontes.',
    'Trouxe duas passagens para ver a lua de cima. A volta fica por sua conta.',
    'Hoje sonhei que a nossa casa tinha velas.',
  ],
  [
    'Bram',
    6,
    false,
    'O punho aberto',
    'Na minha arena, cada vencedor recebe uma moeda com o rosto do derrotado. Tenho medo de contar as minhas.',
    'Uma ourives reconheceu o filho em uma delas. Ela quer os nomes de todos os outros.',
    'Fizemos um mosaico na entrada da arena. A cada luta, a arquibancada fica um minuto calada.',
  ],
  [
    'Ayla',
    4,
    true,
    'A maré da lua',
    'A lua está roubando meu sono. Acho que faz isso desde que o templo fechou.',
    'O reflexo no lago me mostrou a porta do templo. A chave é uma noite inteira sem vigília.',
    'Dormi até tarde. A lua abriu a porta sozinha e o templo agora acolhe quem não consegue descansar.',
    'Entre tanta gente, foi a sua voz que me fez dormir tranquila.',
    'Guardei metade da coberta para você.',
  ],
  [
    'Kiran',
    5,
    true,
    'Pequenas mentiras',
    'Meu povo diz que raposas não deixam rastros. A verdade é que apagamos nossas pegadas com o rabo.',
    'Um filhote se perdeu imitando os adultos. Preciso ensiná-lo a deixar uma trilha.',
    'Pintamos as patas com tinta de amora. Há pegadas roxas por toda a aldeia e ninguém mais se perdeu.',
    'Se eu deixar uma trilha até você, promete que não vai apagá-la?',
    'A tinta de amora saiu do tapete. Quase toda.',
  ],
  [
    'Mina',
    2,
    true,
    'O perfume impossível',
    'Quero guardar o cheiro do ar um segundo antes da chuva. Preciso de um frasco que ainda não exista.',
    'Assoprei areia quente dentro de uma concha. O vidro que nasceu dela continua ouvindo o mar.',
    'O perfume funciona. Meu avô abriu o frasco e lembrou o endereço da primeira casa onde morou.',
    'Decidi guardar este instante sem usar vidro nenhum.',
    'O café está pronto. Fiz do jeito que você gosta.',
  ],
  [
    'Dante',
    3,
    false,
    'Um duelo a menos',
    'Passei trinta anos procurando o homem que partiu esta lâmina. Encontrá-lo é a última promessa que me resta.',
    'Virei a espada contra o sol. A marca da forja é minha. Eu era o aprendiz que errou a têmpera.',
    'Devolvi a lâmina ao fogo e fiz uma enxada. Pela primeira vez tenho planos para a primavera.',
  ],
)
Object.assign(outings, {
  18: [
    'Zaira ensina você a ler o vento pelas nuvens. Vocês erram juntos a previsão.',
    'O navio balança de leve enquanto dividem uma fruta no convés.',
  ],
  20: [
    'Ayla desenha a lua crescente na sua palma e fecha seus dedos em torno dela.',
    'Vocês apagam as velas do templo para ver as estrelas refletidas na pedra.',
  ],
  21: [
    'Kiran deixa pegadas roxas até a fonte e espera você com duas fatias de bolo.',
    'Vocês correm na chuva e acabam dividindo uma toalha junto da lareira.',
  ],
  22: [
    'Mina mistura canela com laranja para tentar descobrir a cor da sua risada.',
    'Ela entrega uma flor de vidro. Dentro, uma gotinha de chuva se move sem parar.',
  ],
})
keepsakes.push(
  'Bússola de nuvens',
  'Mosaico de bronze',
  'Lua de cerâmica',
  'Pegada de amora',
  'Flor de vidro',
  'Lâmina sem fio',
)
personal.push(
  [
    'Zaira precisa de um destino para o correio aéreo.',
    'Levar as cartas aos portos',
    'Buscar as vilas isoladas',
  ],
  [
    'Bram ganhou as chaves da arena.',
    'Criar uma escola',
    'Abrir o pátio aos artistas',
  ],
  [
    'Ayla quer acolher mais viajantes.',
    'Construir uma ala nova',
    'Transformar o pátio em jardim',
  ],
  [
    'Kiran quer ensinar os caminhos da floresta.',
    'Montar uma trilha',
    'Desenhar mapas para as famílias',
  ],
  [
    'Mina tem um frasco vazio.',
    'Guardar a primeira chuva',
    'Arquivar o perfume do pomar',
  ],
  [
    'Dante encontrou um terreno abandonado.',
    'Cultivar ervas',
    'Plantar árvores frutíferas',
  ],
)
const summons = [
  ['Fenda celeste', 'Uma tempestade atinge até seis inimigos e os paralisa.'],
  ['Coração de jade', 'Cura 35% da equipe e levanta um aliado caído.'],
  [
    'Mar de vidro',
    'Congela adversários por quatro segundos e estilhaça a proteção.',
  ],
  [
    'Voo do grifo',
    'Arremessa o grupo inimigo e protege você durante o ataque.',
  ],
  [
    'Aurora rubra',
    'Seu grupo recebe uma barreira e seus golpes ficam mais rápidos.',
  ],
  ['Noite sem fim', 'Amaldiçoa os inimigos próximos e drena vida para você.'],
]
const treasures = [
  ['Couraça de coral', '+25% de vida base'],
  ['Sabre do poente', '+22% de dano básico'],
  ['Passo de névoa', 'Esquiva recarrega 0,55 s antes'],
  ['Cálice da fonte', 'Ervas curam mais 22% da vida'],
  ['Ampulheta real', 'Especial recarrega 4 s antes'],
  ['Presa lunar', 'Acertos básicos restauram 1,2% de vida'],
  ['Olho da águia', '+55 de alcance no ataque básico'],
  ['Broche da guarda', 'Aliados recebem +18% de vida base'],
  ['Chave do eclipse', 'A técnica Q recarrega 1 s antes'],
  ['Manto da vigília', 'Início do posto com 6 s de proteção'],
  ['Anel da chuva', 'Técnica R recarrega 2 s antes'],
  ['Brasão do rei', '+30 de ouro por posto conquistado'],
]
const gameHunts = [
  [
    'Galhardo',
    'Cervo das raízes',
    'Círculos de espinhos avançam pelos quatro lados.',
  ],
  ['Nácar', 'Serpente do abismo', 'Duas ondas se cruzam no alvo.'],
  ['Vulco', 'Escorpião da forja', 'O ferrão deixa uma trilha de fogo.'],
  ['Nival', 'Coruja da nevasca', 'Gelo cai em etapas sobre cada aliado.'],
  [
    'Véspera',
    'Mariposa das sombras',
    'As asas lançam duas espirais de pó violeta.',
  ],
  [
    'Hélion',
    'Leão do horizonte',
    'O rugido traça raios que atravessam o campo.',
  ],
]
const hunters = [
  ['Espinhal', 'Enraíza o chão em volta do grupo.'],
  ['Corsário', 'Salta para a sua retaguarda.'],
  ['Incendiário', 'Faz o solo explodir duas vezes.'],
  ['Caçadora polar', 'Dispara três lanças paralelas.'],
  ['Sombra', 'Desaparece e deixa um chamariz.'],
  ['Arauto', 'Acelera os inimigos ao redor.'],
]

// Pedidos que acompanham os 36 capítulos, na ordem local de cada reino.
const passageHooks = [
  [
    'Vera empurra um carro cheio de sinos sem badalo. “Se eu conseguir levar um a cada vila, talvez as crianças reconheçam o som de casa.”',
    'Uma lontra trouxe a luva de uma das gêmeas. A guarda acendeu a margem inteira para vigiar a passagem.',
    'O capitão cobra uma memória por carroça de fruta. Duas famílias já esqueceram aonde iam.',
    'As rodas pararam. Há gente dormindo entre as pás do moinho e grãos de luz caem dos telhados.',
    'As viúvas trouxeram uma mesa desmontada. Cada tábua guarda a letra de alguém que ainda pode voltar.',
    'A estrada até a coroa se fechou. Os galhos se abrem ao ouvir o som de rodas ou de vidro partido.',
  ],
  [
    'A pescadora Riva aponta os clarões no cais. “Meu pai seguia essas luzes. Anteontem deram com o barco dele numa praça.”',
    'Sacos de sal escondem cartas de presos. A tinta evapora quando passa sob a luz dos fiscais.',
    'A cidade debaixo do cais está acordando. Riva enxerga a si mesma na fila dos que esperam passagem.',
    'Cada ilha toca uma sirene diferente. Os pilotos querem silenciar as torres antes da próxima travessia.',
    'A tripulação cortou o brasão das velas para fazer macas. Os vigias procuram os feridos.',
    'O último cargueiro leva água doce para o paço. As famílias da praia só têm potes de barro.',
  ],
  [
    'A areia queima os pés até de madrugada. Um mineiro oferece o próprio turno de descanso para abrir caminho.',
    'A locomotiva voltou vazia. As lanternas ao longo do trilho continuam marcando a sombra de passageiros.',
    'Duas aguadeiras desviaram um cano de bronze para o bairro baixo. O brilho dos postos denuncia a obra.',
    'O campeão da arena largou o escudo. Precisa das duas mãos para levar os amigos até o portão.',
    'Um aprendiz roubou o molde que imprime o dia nas moedas. Quer levar o segredo de volta aos poços.',
    'Na escada do terraço, os patrões contam minutos como quem conta soldados. A descida está deserta.',
  ],
  [
    'Há uma frase suspensa entre os pinheiros. Cada vez que a luz passa por ela, uma casa fica sem voz.',
    'As agulhas de gelo têm nomes de barcos. A barqueira reconhece o do irmão que prometeu vir buscá-la.',
    'Uma médica aquece as mãos sobre o último candeeiro. Os frascos de remédio não podem congelar.',
    'Os noviços fugiram com as cartas do inverno. Uma das malas soluça quando a lua bate nas fechaduras.',
    'A noiva amarrou fitas na ponte para os viajantes se orientarem. As sentinelas estão cortando os laços.',
    'A escada lunar desce para o mesmo lugar de onde parte. Os guias procuram uma quebra no reflexo.',
  ],
  [
    'Os lampejos atraem as sombras dos afogados. A velha do charco reconhece nelas os passos da neta.',
    'A primeira atriz continua em cena para cobrir a retirada dos músicos. A água já molhou a bainha do vestido.',
    'Tecelões escondidos bordaram um mapa na seda. Cada ponto que brilha revela uma casa aos soldados.',
    'O escriba trocou os registros de mortos e vivos. Uma fila de fantasmas pede direito de passagem.',
    'As paredes seguem o viajante mais barulhento. Os moradores embrulharam as rodas dos carros em cobertores.',
    'Do outro lado do espelho uma menina tira a máscara. Pela primeira vez, o rosto continua lá.',
  ],
  [
    'Um pastor conta os sóis no céu. Falta um. Ele mostra a marca de uma pequena esfera que rolou pela estrada.',
    'Cestos descem da cidade suspensa carregados de gente. As vigias miram os cabos.',
    'O aqueduto transporta água para cima. Há mensagens de cinco reinos presas nas grades da comporta.',
    'O último rei deixou o túmulo aberto. A passagem subterrânea leva ao quarto onde a Faroleira cresceu.',
    'Cinco sombras caminham na frente do carro. Cada uma carrega a lembrança de um decreto.',
    'A estrada termina na soleira da torre. Sua irmã abre a janela e pede para você trazer o mundo consigo.',
  ],
]
const passageLetters = [
  [
    'Vera mandou uma roda de brinquedo. Uma menina gravou nela o nome de cada um dos passageiros.',
    'Sem as torres, os coletores se perderam. Os moradores plantaram macieiras nos buracos dos cristais.',
  ],
  [
    'Riva acabou de fazer a primeira entrega sem precisar olhar o mapa. O pai foi com ela.',
    'A vila aprendeu a orientar os barcos com bandeiras de pano. A primeira leva trouxe água doce.',
  ],
  [
    'A carroça virou ambulância. Os mineiros levam os feridos ao hospital antes da troca de turno.',
    'Os relógios da forja pararam por uma manhã. Um aprendiz dormiu até acordar por conta própria.',
  ],
  [
    'As cartas chegaram secas. A médica respondeu a todas com a mesma letra trêmula.',
    'Durante o apagão, os guias descobriram uma passagem no gelo. Marcaram a rota com fitas azuis.',
  ],
  [
    'Os músicos voltaram no carro. A atriz recebeu a companhia inteira em casa para jantar.',
    'Os vigias deixaram de reconhecer as máscaras. Os tecelões abriram a estrada para os fugitivos.',
  ],
  [
    'A última caravana chegou à torre com cinco sacos de cartas. A primeira era para você.',
    'No escuro, a capital descobriu as estrelas. A praça do palácio virou um observatório.',
  ],
]
