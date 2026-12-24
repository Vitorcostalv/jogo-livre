// As duas pistas de cada aliado ficam em margens opostas do campo.
const sideTrails = [
  [
    0,
    'Um furo de agulha no mapa coincide com uma pedra branca. Sob ela, setas apontam para o outro lado do rio.',
    'O irmão de Lia gravou dois caminhos na última tábua. O que devemos copiar?',
    'A trilha para as famílias',
    'O atalho dos batedores',
  ],
  [
    0,
    'O cinzel bate em falso. Bento remove a pedra e descobre um tubo de cobre.',
    'Na outra ponta há um rolo com os nomes da muralha. Bento espera sua opinião.',
    'Devolver os nomes à vila',
    'Gravar os nomes nos escudos',
  ],
  [
    1,
    'Íris encosta o ouvido numa válvula e reconhece três toques curtos. A resposta vem da ribanceira oposta.',
    'A parteira manda uma lista de crianças presas no bairro. Quem vai primeiro?',
    'Enviar os socorristas',
    'Abrir a passagem à força',
  ],
  [
    1,
    'A bainha da velha bandeira prende uma bússola. A agulha aponta para um mastro caído.',
    'A capitã tem madeira para um barco só. Cael traz as ferramentas.',
    'Construir uma balsa',
    'Fazer um bote veloz',
  ],
  [
    4,
    'Uma palavra escapou de um cartaz da ópera. Nara a segue até uma caixa de máscaras.',
    'Na caixa está a voz do comprador, trêmula. “Agora posso escolher o que cantar.”',
    'Uma canção de ninar',
    'O hino dos rebeldes',
  ],
  [
    2,
    'Oto põe uma gota de água num elo da corrente. O metal revela o endereço de uma oficina.',
    'Os pescadores devolvem a bigorna. Ainda há tempo para um último trabalho.',
    'Reforçar os cascos',
    'Forjar arpões',
  ],
  [
    2,
    'Há uma faixa de vidro azul entre as cinzas. Sol recolhe um punhado de sementes incrustadas.',
    'No outro forno, duas jardineiras disputam o pouco chão que ainda está quente.',
    'Plantar ervas medicinais',
    'Cultivar espinhos',
  ],
  [
    4,
    'O papel do mar quase voa com o vento. Ravi encontra um convite para um ensaio secreto na margem oposta.',
    'A cortina abre para um público de refugiados. Ravi pede um final improvisado.',
    'O mar carrega os náufragos',
    'O mar derruba as torres',
  ],
  [
    5,
    'A agulha deixa um rastro de faíscas nos degraus. A luz se divide sobre o rio.',
    'Ema descobre dois encaixes para a bússola. Apenas um ainda funciona depois do poente.',
    'Orientar os barcos',
    'Guiar os lanceiros',
  ],
  [
    0,
    'Uma capa de lona enganchou numa das estacas. Dália reconhece o cheiro de piche da sua balsa.',
    'O capitão se oferece para pagar a travessia com a última carga da guarita.',
    'Aceitar os remédios',
    'Pedir os aríetes',
  ],
  [
    3,
    'Juno encontra pelos de loba no gelo. Um dos patins do trenó foi consertado com um pedaço do cachecol.',
    'A filha de Juno deixou um pedido de ajuda no trenó. O que mandamos de volta?',
    'Cobertores e comida',
    'Flechas de sinalização',
  ],
  [
    2,
    'Um redemoinho de areia desenha pegadas molhadas. Samir aponta um reflexo na outra margem.',
    'O rapaz oferece a tampa do oásis. Samir pode aliviar a pressão antes de fechar o frasco.',
    'Encher as cisternas',
    'Romper a represa',
  ],
  [
    1,
    'Rosa dobra o cartaz. Duas pétalas se sobrepõem e formam o contorno de um velho armazém.',
    'Há facas de dança escondidas no chão. A rebelião precisa de uma entrada discreta.',
    'Escoltar os feridos',
    'Distrair a guarda',
  ],
  [
    0,
    'Ansel encontra uma raiz branca enrolada no cano do poço. Ela cresce em direção a outra nascente.',
    'A grade está cedendo. A primeira água traz lascas de minério.',
    'Filtrar a água',
    'Usar a pressão contra a grade',
  ],
  [
    3,
    'Um peixe embrulhado em folhas espera por Téo. Do outro lado alguém ergue uma pata.',
    'O urso trouxe os dois filhotes para a primeira lição. Téo lhe dá a palavra.',
    'Ensinar a nadar',
    'Ensinar o bote',
  ],
  [
    1,
    'Maíra mergulha o diário. Linhas invisíveis aparecem entre as anotações do velho cais.',
    'A nova corrente leva à praia por poucos minutos. Maíra segura o badalo do sino.',
    'Esperar os pescadores',
    'Lançar a frota agora',
  ],
  [
    4,
    'Uma pena de tinta se agita no caminho. As gotas na ponta formam o desenho de uma janela.',
    'A andorinha voltou. Silas quer que você escolha o desenho da próxima página.',
    'Desenhar um ninho',
    'Criar uma ventania',
  ],
  [
    3,
    'Sob um pinheiro há um fio dourado. Yuna o estica até descobrir a dobra esquecida do tecido.',
    'As duas versões da história finalmente se encontram. O que bordar entre elas?',
    'Uma casa aberta',
    'Duas lanças cruzadas',
  ],
  [
    1,
    'Uma corda grossa vibra sem vento. Zaira reconhece o nó duplo que ensinou ao imediato.',
    'A tempestade presa à torre cabe agora na palma de uma mão. Zaira ergue a tampa de uma caixa.',
    'Guardar o vento para a volta',
    'Soltar o vendaval',
  ],
  [
    2,
    'A ourives deixou um anel de cobre no caminho. Bram lê algumas iniciais por dentro do aro.',
    'Uma gaveta cheia de moldes guarda as impressões dos aprendizes. A ourives aquece o metal.',
    'Fazer medalhões para as famílias',
    'Fundir uma manopla',
  ],
  [
    3,
    'Ayla fecha os olhos. O reflexo da lua continua sob suas pálpebras e aponta para uma escada.',
    'No último degrau um vigia luta contra o sono. Ayla retira a chave do bolso dele.',
    'Assumir a vigília',
    'Acordar as sentinelas',
  ],
  [
    0,
    'Pequenas marcas de patas voltam sempre à mesma árvore. Kiran encontra um segundo rastro sobre as folhas.',
    'O filhote dorme junto à raiz. Amanhã vai tentar seguir a família de novo.',
    'Marcar pontos de descanso',
    'Ensinar a seguir a presa',
  ],
  [
    4,
    'Mina escuta a concha. Há um ruído de passos entre duas ondas e um tilintar de frascos.',
    'A vidreira aceita guardar um único cheiro. Mina olha para você antes de fechar a tampa.',
    'Pão quente depois da chuva',
    'Ferro e faísca',
  ],
  [
    2,
    'Dante encontra a outra metade da lâmina. Ela tem a mesma falha da primeira. Há uma oficina acesa no horizonte.',
    'O mestre coloca a espada de volta nas mãos de Dante. “Desta vez, escolha a têmpera.”',
    'Transformar em ferramenta',
    'Refazer a lâmina',
  ],
]
const trailPerks = [
  'Amparo • restaura 18% da sua vida se ela cair abaixo de 40%.',
  'Ímpeto • acelera seus ataques por quatro segundos quando um chefe aparece.',
]
function trailAction(i) {
  const [r] = sideTrails[i],
    stage = s.trails[i]
  if (stage >= 2) return '<small>' + trailPerks[stage - 2] + '</small>'
  if (!s.team.includes(i))
    return '<small>Leve no grupo para seguir a pista.</small>'
  if (!canTravel(s, r))
    return (
      '<small>Pista em ' + realms[r][0] + '. Conclua os cinco decretos.</small>'
    )
  return btn(
    (stage ? 'Segunda pista' : 'Seguir pista') + ' • ' + realms[r][0],
    'trackAlly(' + i + ')',
  )
}
function trackAlly(i) {
  if (!s.team.includes(i) || s.trails[i] > 1 || !canTravel(s, sideTrails[i][0]))
    return
  s.trace = i
  save()
  explore(sideTrails[i][0])
}
function addTrail(r, places) {
  const i = s.trace
  if (
    i < 0 ||
    !s.team.includes(i) ||
    s.trails[i] >= 2 ||
    sideTrails[i][0] !== r
  )
    return
  const left = [
    [145, 165],
    [774, 764],
    [486, 1125],
    [175, 795],
  ]
  const right = [
    [1150, 124],
    [1750, 813],
    [1280, 1110],
    [1570, 298],
  ]
  const [x, y] = ((s.trails[i] + i) % 2 ? right : left)[i % 4]
  places.push({ x, y, id: i, type: 'trace' })
}
function traceScene(i) {
  if (!s.team.includes(i) || s.trails[i] >= 2) return
  field = null
  release()
  const [, first, last, help, rush] = sideTrails[i]
  const opening = s.trails[i] === 0
  s.trails[i] = 1
  save()
  dialog(
    cast[i][3],
    cast[i][0],
    face(i, 'big') +
      '<p>' +
      (opening ? first : last) +
      '</p>' +
      (opening
        ? ''
        : '<p>Escolha um efeito permanente. Funciona uma vez por luta enquanto o aliado estiver de pé no grupo. Você também recebe cinco fichas e três de vínculo.</p>'),
    opening
      ? btn('Localizar segunda pista', 'trackAlly(' + i + ')', 'primary')
      : btn(help + ' • ' + trailPerks[0], 'resolveTrail(' + i + ',2)') +
          btn(rush + ' • ' + trailPerks[1], 'resolveTrail(' + i + ',3)'),
  )
}
function resolveTrail(i, k) {
  if (![2, 3].includes(k) || s.trails[i] !== 1 || !s.team.includes(i)) return
  s.trails[i] = k
  s.bond[i] += 3
  s.fortune.tokens += 5
  s.trace = -1
  save()
  dialog(
    'Pista concluída',
    cast[i][0],
    face(i, 'big') +
      '<p>' +
      sideTrails[i][k + 1] +
      '</p><p>' +
      trailPerks[k - 2] +
      '</p>',
    btn('Conversar', 'talk(' + i + ')', 'primary') + btn('Grupo', 'camp(1)'),
  )
}
