// Os primeiros 12 volumes correspondem às duas bancas de cada reino.
// Nome, preço em ouro, recarga em segundos, efeito.
const volumes = [
  [
    'Seiva viva',
    45,
    14,
    'Restaura 30% da vida do grupo e protege por 1 segundo.',
  ],
  [
    'Raiz de ferro',
    95,
    10,
    'Prende os inimigos próximos por 3 s e quebra os escudos deles.',
  ],
  ['Ressaca', 120, 9, 'Uma onda empurra e fere os inimigos da arena.'],
  [
    'Arpão real',
    175,
    8,
    'Puxa o alvo marcado ou mais próximo até você e o paralisa por 2 s.',
  ],
  [
    'Chuva de brasas',
    210,
    13,
    'Três meteoros atingem em sequência a região do alvo.',
  ],
  [
    'Gume solar',
    250,
    14,
    'Durante 6 s seus ataques básicos ficam mais rápidos e seu próximo ataque fica pronto.',
  ],
  [
    'Abrigo polar',
    265,
    16,
    'Protege o grupo por 4 s e cura 10% da vida dos sobreviventes.',
  ],
  [
    'Fratura',
    310,
    10,
    'Fere todos os inimigos. O dano triplica contra alvos imobilizados.',
  ],
  [
    'Sombra faminta',
    345,
    11,
    'Drena 7% de vida máxima por inimigo ao redor e aplica uma maldição por 6 s.',
  ],
  [
    'Truque de cena',
    390,
    12,
    'Teleporta você para trás do alvo, causa dano e concede 2 s de proteção.',
  ],
  [
    'Segundo sol',
    490,
    19,
    'Levanta os aliados caídos com metade da vida e cura os demais em 25%.',
  ],
  [
    'Juízo da torre',
    550,
    16,
    'Causa dano em toda a arena e executa inimigos comuns com até 40% de vida.',
  ],
  ['Tempo roubado', 0, 18, 'Recarrega Q, E, R, esquiva e aparo imediatamente.'],
  [
    'Poço de estrelas',
    0,
    15,
    'Atrai os inimigos ao alvo e cria uma zona de dano e cura com quatro pulsos.',
  ],
  [
    'Rugido ancestral',
    0,
    14,
    'Paralisa todos por 3 s e causa dano dobrado contra chefes.',
  ],
  [
    'Pacto dos dois',
    0,
    20,
    'Duas explosões atingem os adversários mais fortes. Áreas sobrepostas acertam duas vezes.',
  ],
  [
    'Fio da vida',
    0,
    19,
    'Revive aliados, cura 45% do grupo e protege todos por 2 s.',
  ],
  [
    'Maré absoluta',
    0,
    22,
    'Dissipa os ataques anunciados, fere e imobiliza os inimigos por 4 s e recarrega R.',
  ],
]
const distinctions = [
  '+10% de vida máxima para o herói',
  '+10% de dano nos ataques básicos do herói',
  'Esquiva recarrega 0,3 s antes',
  '+15 de ouro por posto da campanha',
  'Livro recarrega 15% mais rápido',
  'Grupo protegido nos primeiros 3 s',
]
// Nome da conquista, título, requisito, meta, progresso, bônus e volume concedido.
const feats = [
  [
    'Primeiros passos',
    'Pé na Estrada',
    'Conquiste um posto',
    1,
    (s) => s.tracks.reduce((a, b) => a + b, 0),
    0,
  ],
  [
    'Mãos firmes',
    'Duelista do Tempo',
    'Apare cinco golpes',
    5,
    (s) => s.library.parries,
    2,
    12,
  ],
  [
    'Do outro lado',
    'Vigia dos Espelhos',
    'Resolva três ruínas',
    3,
    (s) => s.amulets.length,
    4,
    13,
  ],
  [
    'Presa maior',
    'Voz das Feras',
    'Vença uma caçada individual',
    1,
    (s) => s.hunts.length,
    1,
    14,
  ],
  [
    'Dois contra o mundo',
    'Quebra-Coroas',
    'Vença uma caçada em dupla',
    1,
    (s) => s.twins.length,
    5,
    15,
  ],
  [
    'Laços de sangue',
    'Guardião dos Laços',
    'Conclua três trilhas pessoais',
    3,
    (s) => s.trails.filter((v) => v >= 2).length,
    0,
    16,
  ],
  [
    'Depois do horizonte',
    'Soberano das Marés',
    'Decida o destino dos seis reinos',
    6,
    (s) => s.reigns.length,
    4,
    17,
  ],
  [
    'Primeira leitura',
    'Aprendiz de Runas',
    'Aprenda um livro',
    1,
    (s) => s.library.owned.length,
    4,
  ],
  [
    'Estante completa',
    'Arquimago do Farol',
    'Aprenda todos os livros',
    18,
    (s) => s.library.owned.length,
    4,
  ],
  [
    'Magia na ponta dos dedos',
    'Tecelão de Feitiços',
    'Use magias de livros',
    50,
    (s) => s.library.casts,
    4,
  ],
  [
    'Uma nova família',
    'Alma da Companhia',
    'Reúna um grupo de quatro',
    4,
    (s) => 1 + s.team.length,
    5,
  ],
  [
    'Mesa comprida',
    'Coração do Acampamento',
    'Conheça todos os recrutáveis',
    24,
    (s) => s.met.length,
    5,
  ],
  [
    'De portas abertas',
    'Senhor da Vila',
    'Compre a casa',
    1,
    (s) => Number(s.house),
    3,
  ],
  [
    'Duas chaves',
    'Amor das Marés',
    'Case com um aliado',
    1,
    (s) => Number(s.spouse >= 0),
    0,
  ],
  [
    'Passagem segura',
    'Guia da Caravana',
    'Complete dez escoltas',
    10,
    (s) => s.paths.reduce((n, v) => n + v[0], 0),
    3,
  ],
  [
    'Luzes apagadas',
    'Fantasma da Ponte',
    'Complete dez sabotagens',
    10,
    (s) => s.paths.reduce((n, v) => n + v[1], 0),
    2,
  ],
  [
    'Olho de lince',
    'Descobridor',
    'Encontre os 18 baús',
    18,
    (s) => s.relics.length,
    3,
  ],
  [
    'Roda da fortuna',
    'Favorito da Sorte',
    'Obtenha os exclusivos da roleta',
    24,
    (s) =>
      s.fortune.heroes.length +
      s.fortune.powers.length +
      s.fortune.items.length,
    3,
  ],
  [
    'Em pé até o fim',
    'Veterano',
    'Derrote 100 inimigos',
    100,
    (s) => s.kills,
    1,
  ],
  [
    'Lenda da estrada',
    'Flagelo das Legiões',
    'Derrote mil inimigos',
    1000,
    (s) => s.kills,
    1,
  ],
  [
    'Ataque contínuo',
    'Dança das Lâminas',
    'Alcance uma sequência de 12 golpes',
    12,
    (s) => s.library.combo,
    2,
  ],
  [
    'Cada fera pelo nome',
    'Mestre das Feras',
    'Vença as seis caçadas individuais',
    6,
    (s) => s.hunts.length,
    1,
  ],
  [
    'Sem rival',
    'Sol Invicto',
    'Vença as seis duplas',
    6,
    (s) => s.twins.length,
    5,
  ],
  [
    'Arquivo vivo',
    'Cronista Real',
    'Receba todas as recompensas do bestiário',
    33,
    (s) => s.bounties.length,
    0,
  ],
]
function initLibrary(s) {
  s.library ??= {
    owned: [],
    earned: [],
    book: -1,
    title: -1,
    parries: 0,
    casts: 0,
    combo: 0,
    unread: [],
  }
}
function validateLibrary(s) {
  const a = s.library
  const ids = (v, n) =>
    Array.isArray(v) &&
    v.length === new Set(v).size &&
    v.every((i) => Number.isInteger(i) && i >= 0 && i < n)
  if (
    !ids(a.owned, volumes.length) ||
    !ids(a.earned, feats.length) ||
    !ids(a.unread, feats.length) ||
    !a.unread.every((i) => a.earned.includes(i)) ||
    !(a.book === -1 || a.owned.includes(a.book)) ||
    !(a.title === -1 || a.earned.includes(a.title)) ||
    ![a.casts, a.parries, a.combo].every(
      (v) => Number.isSafeInteger(v) && v >= 0,
    ) ||
    feats.some(
      (v, i) =>
        v[6] !== undefined && a.earned.includes(i) !== a.owned.includes(v[6]),
    )
  )
    throw Error('Registro de livros inválido')
}
function milestones(s) {
  const a = s.library,
    won = []
  for (const [i, entry] of feats.entries()) {
    if (a.earned.includes(i) || entry[4](s) < entry[3]) continue
    a.earned.push(i)
    a.unread.push(i)
    won.push(i)
    if (entry[6] !== undefined) a.owned.push(entry[6])
  }
  return won
}
function purchaseBook(s, i) {
  const a = s.library,
    price = volumes[i]?.[1]
  if (
    !Number.isInteger(i) ||
    !price ||
    !canTravel(s, Math.floor(i / 2)) ||
    a.owned.includes(i) ||
    s.gold < price
  )
    return false
  s.gold -= price
  a.owned.push(i)
  milestones(s)
  return true
}
function hasTitle(s, k) {
  return feats[s.library?.title]?.[5] === k
}
function castVolume(s, b) {
  const a = s.library,
    i = a.book,
    p = b.p
  if (i < 0 || !a.owned.includes(i) || b.bookCd > 0) return false
  const foes = b.enemies.filter((e) => e.hp > 0)
  const target = b.lock?.hp > 0 ? b.lock : near(p, foes)
  if (!target && ![0, 5, 6, 10, 12, 16].includes(i)) return false
  const around = foes.filter((e) => dist(e, p) < 285)
  if (!around.length && [1, 8].includes(i)) return false
  const hurt = (e, n) => hit(b, e, n * power(s), '#ffdf84')
  const freeze = (e, n) => {
    e.root = Math.max(n, e.root)
    flash(b, e, '#73edff', 38)
  }
  const restore = (fraction, seconds, revive = false) => {
    for (let h of b.party) {
      if (h.hp <= 0 && !revive) continue
      heal(b, h, h.max * (h.hp > 0 ? fraction : 0.5), revive)
      h.inv = Math.max(h.inv, seconds)
    }
  }
  switch (i) {
    case 0:
      restore(0.3, 1)
      break
    case 1:
      for (let e of around) {
        e.shield = false
        freeze(e, 3)
        hurt(e, 65)
      }
      break
    case 2:
      for (let e of foes) {
        toward(b, e, p, -155)
        hurt(e, 62)
      }
      break
    case 3:
      toward(b, target, p, Math.max(0, dist(target, p) - 40))
      freeze(target, 2)
      hurt(target, 175)
      break
    case 4:
      b.pulses.push({
        x: target.x,
        y: target.y,
        count: 3,
        delay: 0.18,
        kind: 'star',
      })
      break
    case 5:
      b.fury = Math.max(b.fury, 6)
      p.cd = 0
      break
    case 6:
      restore(0.1, 4)
      break
    case 7:
      for (let e of foes) hurt(e, e.root > 0 ? 270 : 90)
      break
    case 8:
      for (let e of around) {
        e.dot = Math.max(6, e.dot)
        hurt(e, 62)
        heal(b, p, p.max * 0.07)
      }
      break
    case 9:
      p.x = target.x - (target.dir || 1) * 44
      p.y = target.y
      move(b, p, 0, 0, 0)
      p.inv = Math.max(p.inv, 2)
      hurt(target, 210)
      break
    case 10:
      restore(0.25, 0, true)
      break
    case 11:
      for (let e of foes)
        hurt(e, !e.boss && e.hp <= e.max * 0.4 ? e.max * 3 : 165)
      break
    case 12:
      p.q = p.e = p.dash = b.guardCd = b.artCd = 0
      break
    case 13:
      for (let e of foes)
        toward(b, e, target, Math.max(0, dist(e, target) - 60))
      b.pulses.push({
        x: target.x,
        y: target.y,
        count: 4,
        delay: 0.1,
        kind: 'well',
      })
      break
    case 14:
      for (let e of foes) {
        freeze(e, 3)
        hurt(e, e.boss ? 250 : 125)
      }
      break
    case 15:
      for (let e of [...foes].sort((x, y) => y.hp - x.hp).slice(0, 2)) {
        flash(b, e, '#ff9c5e', 225)
        for (let f of foes) if (dist(f, e) <= 225) hurt(f, 195)
      }
      break
    case 16:
      restore(0.45, 2, true)
      break
    case 17:
      b.zones = []
      b.artCd = 0
      for (let e of foes) {
        freeze(e, 4)
        hurt(e, 300)
      }
      break
  }
  b.rune = { i, x: p.x, y: p.y, start: b.elapsed }
  p.cast = 0.48
  cue(b, 'ember')
  a.casts++
  b.bookCd = volumes[i][2] * (hasTitle(s, 4) ? 0.85 : 1)
  flash(b, p, '#fff2a8', 78, volumes[i][0])
  flash(b, p, '#bc9bff', 150)
  return true
}

function learnedScroll(i) {
  const a = s.library
  if (!a.owned.includes(i)) return
  a.book = a.book === i ? -1 : i
  camp(13)
}
function wearTitle(i) {
  if (!s.library.earned.includes(i)) return
  s.library.title = s.library.title === i ? -1 : i
  camp(14)
}
function tomeCover(i) {
  const colors = [
    '#21755f',
    '#205388',
    '#97482c',
    '#387b89',
    '#794f91',
    '#935127',
    '#413a8f',
  ]
  return (
    '<span aria-hidden="true" class="codexBook" style="--cloth:' +
    colors[Math.min(6, Math.floor(i / 2))] +
    '"><i>' +
    [
      '✤',
      '♜',
      '≈',
      '⚓',
      '✹',
      '☀',
      '❄',
      '◆',
      '☾',
      '♠',
      '☼',
      '⚔',
      '◷',
      '✦',
      '♞',
      '♛',
      '♥',
      '✵',
    ][i] +
    '</i></span>'
  )
}
function volumeCard(i, atShop = false) {
  const a = s.library,
    [name, cost, cd, effect] = volumes[i],
    r = Math.floor(i / 2),
    vendor = i % 2
  const own = a.owned.includes(i)
  const source = cost
    ? realms[r][0] + ' · ' + vendors[r][vendor]
    : feats.find((v) => v[6] === i)[0]
  let action
  if (own)
    action = btn(
      a.book === i ? 'Desequipar livro' : 'Equipar em F',
      'learnedScroll(' + i + ')',
      a.book === i ? 'on' : 'primary',
    )
  else if (atShop)
    action = btn(
      'Comprar e aprender • ' + cost + ' ouro',
      'buyScroll(' + i + ')',
      'primary',
      s.gold < cost,
    )
  else if (cost)
    action = btn(
      canTravel(s, r)
        ? 'Ir à loja • ' + cost + ' ouro'
        : 'Aguarde a abertura de Aurora',
      'openShop(' + r + ',' + vendor + ')',
      '',
      !canTravel(s, r),
    )
  else
    action = btn(
      'Ver conquista',
      'seeFeat(' + feats.findIndex((v) => v[6] === i) + ')',
    )
  return card(
    row(
      tomeCover(i) +
        '<div>' +
        eye(cost ? 'Manual' : 'Lendário') +
        '<strong>' +
        name +
        '</strong></div>',
    ) +
      '<p>' +
      effect +
      '</p><small>Recarga • ' +
      Number((cd * (hasTitle(s, 4) ? 0.85 : 1)).toFixed(2)).toLocaleString(
        'pt-BR',
      ) +
      ' s<br>' +
      source +
      '</small><hr>' +
      action,
  )
}
function buyScroll(i) {
  if (!purchaseBook(s, i)) return
  save()
  dialog(
    'Você aprendeu uma magia',
    volumes[i][0],
    volumeCard(i),
    btn(
      'Voltar à loja',
      'openShop(' + Math.floor(i / 2) + ',' + (i % 2) + ')',
    ) + btn('Livros', 'camp(13)'),
  )
}
function spellShelf() {
  const a = s.library
  let list = volumes
    .map((v, i) => i)
    .sort((x, y) => Number(a.owned.includes(y)) - Number(a.owned.includes(x)))
  return (
    '<h2>Livros • ' +
    a.owned.length +
    '/18</h2><p>Aprenda uma vez e troque quando quiser. F lança o livro equipado com recarga própria. R continua disponível. No celular, use o botão violeta.</p>' +
    (a.book >= 0
      ? eye('Em uso • ' + volumes[a.book][0])
      : eye('Sem livro equipado')) +
    '<div class="grid roster">' +
    list.map((i) => volumeCard(i)).join('') +
    '</div>'
  )
}
function seeFeat(i) {
  camp(14)
  document.getElementById('feat' + i)?.scrollIntoView({ block: 'center' })
}
function honors() {
  const a = s.library,
    fresh = [...a.unread]
  a.unread = []
  save()
  const rows = feats.map(([name, title, goal, total, read, perk, gift], i) => {
    const done = a.earned.includes(i),
      count = done ? total : Math.min(total, read(s))
    return (
      '<section id="feat' +
      i +
      '" class="card ' +
      (fresh.includes(i) ? 'located' : '') +
      '">' +
      eye(
        fresh.includes(i)
          ? '✦ Nova conquista'
          : done
            ? '✓ Conquistado'
            : 'Em progresso',
      ) +
      '<h3>' +
      name +
      '</h3><p>' +
      goal +
      ' · ' +
      count +
      '/' +
      total +
      '</p>' +
      meter(count / total) +
      '<p><b>♛ ' +
      title +
      '</b><br><small>' +
      distinctions[perk] +
      '</small></p>' +
      (gift !== undefined
        ? '<p>Livro • ' +
          volumes[gift][0] +
          '</p>' +
          (done ? btn('Ver livros', 'camp(13)') : '')
        : '') +
      btn(
        a.title === i ? 'Retirar título' : 'Usar título',
        'wearTitle(' + i + ')',
        a.title === i ? 'on' : '',
        !done,
      ) +
      '</section>'
    )
  })
  const order = feats
    .map((_, i) => i)
    .sort(
      (x, y) =>
        Number(fresh.includes(y)) - Number(fresh.includes(x)) ||
        Number(a.earned.includes(y)) - Number(a.earned.includes(x)),
    )
  return (
    '<h2>Conquistas • ' +
    a.earned.length +
    '/' +
    feats.length +
    '</h2><p>Cada conquista libera um título. Só o título em uso concede seu bônus. Livros de recompensa entram automaticamente na estante.</p><div class="grid roster">' +
    order.map((i) => rows[i]).join('') +
    '</div>'
  )
}
