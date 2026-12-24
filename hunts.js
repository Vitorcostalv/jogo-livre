const vendors = [
  ['Botica do Carvalho', 'Ferraria do Vau'],
  ['Casa das Conchas', 'Estaleiro do Norte'],
  ['Tenda da Duna', 'Forja das Brasas'],
  ['Raízes de Inverno', 'Casa do Aço Azul'],
  ['Perfumes da Névoa', 'Oficina das Máscaras'],
  ['Jardim da Alvorada', 'Bazar do Sol'],
]
const mixtures = [
  ['Casca de ferro', '+35% de vida na próxima luta.'],
  ['Vento rubro', 'Ataques rápidos nos primeiros 25 segundos.'],
  ['Bruma', 'Proteção por 12 segundos no começo da luta.'],
]

function shopStock(s, r, kind) {
  const id = r * 2 + kind,
    off = Math.max(0, 100 - Math.min(25, s.fame[r] + (r === s.caravan ? 8 : 0)))
  const menu = kind
    ? [
        ['Afiar arma', Math.ceil((s.gear + 1) * 0.48 * off), s.gear >= 20],
        [
          'Reforçar armadura',
          Math.ceil((s.armor + 1) * 0.48 * off),
          s.armor >= 20,
        ],
        ['5 fichas da roleta', Math.ceil(1.2 * off), s.stores[id] > s.days],
      ]
    : [
        ['5 ervas', Math.ceil(0.41 * off), false],
        [mixtures[r % 3][0], Math.ceil(0.57 * off), false],
        [
          mixtures[(r + 1) % 3][0],
          Math.ceil(0.44 * off),
          s.stores[id] > s.days,
        ],
      ]
  return menu
}
function shopBuy(s, r, kind, i) {
  if (!canTravel(s, r) || ![0, 1].includes(kind) || ![0, 1, 2].includes(i))
    return false
  const [label, price, sold] = shopStock(s, r, kind)[i]
  if (sold || price > s.gold) return false
  if (i === 2) s.stores[r * 2 + kind] = s.days + 3
  s.gold -= price
  if (kind) {
    if (i === 0) s.gear++
    else if (i === 1) s.armor++
    else s.fortune.tokens += 5
  } else if (i === 0) s.herb += 5
  else s.stock[(r + i - 1) % 3]++
  return true
}
function openShop(r, kind) {
  field = null
  release()
  const stock = shopStock(s, r, kind)
  dialog(
    realms[r][0] + ' • ' + s.gold + ' ouro',
    vendors[r][kind],
    '<p>' +
      (kind
        ? 'Equipamento até o nível 20. O mercador troca ouro por fichas a cada três postos.'
        : 'Prepare uma mistura para usar ao iniciar o próximo combate. A última oferta volta a cada três postos.') +
      '</p><div class="stack">' +
      stock
        .map(([label, price, sold], i) =>
          btn(
            label +
              ' · ' +
              (sold
                ? i === 2
                  ? 'Volta em ' + (s.stores[2 * r + kind] - s.days) + ' postos'
                  : 'Máximo'
                : price + ' ouro'),
            'shopBuy(s,' +
              r +
              ',' +
              kind +
              ',' +
              i +
              ');save();openShop(' +
              r +
              ',' +
              kind +
              ')',
            '',
            sold || price > s.gold,
          ),
        )
        .join('') +
      '</div><hr>' +
      eye('Livraria') +
      volumeCard(2 * r + kind, true) +
      '<hr>' +
      stockView(r, kind),
    btn('Voltar ao campo', 'explore(' + r + ')') + btn('Roleta', 'camp(10)'),
  )
}
function stockView(r = -1, kind = 0) {
  return (
    eye('Misturas para a próxima luta') +
    mixtures
      .map(
        ([n, d], i) =>
          '<p>' +
          btn(
            n + ' × ' + s.stock[i] + (s.potion === i ? ' • preparada' : ''),
            's.potion=s.potion===' +
              i +
              '?-1:' +
              i +
              ';save();' +
              (r < 0 ? 'camp(3)' : 'openShop(' + r + ',' + kind + ')'),
            s.potion === i ? 'on' : '',
            !s.stock[i],
          ) +
          ' <small>' +
          d +
          '</small></p>',
      )
      .join('')
  )
}
function prepareFight(s, b) {
  const k = s.potion
  if (!Number.isInteger(k) || k < 0 || !s.stock[k]) return
  s.stock[k]--
  s.potion = -1
  if (k === 0) {
    b.p.hp = b.p.max = Math.round(b.p.max * 1.35)
  }
  if (k === 1) b.fury = 25
  if (k === 2) b.p.inv = 12
}
function huntCard(r) {
  return (
    '<i class="pic beast" style="background-position:' +
    (r % 3) * 50 +
    '% ' +
    (r >= 3 ? 100 : 0) +
    '%"></i>'
  )
}
function huntIntro(r) {
  if (!canTravel(s, r)) return
  field = null
  release()
  const [name, title, pattern] = gameHunts[r]
  dialog(
    realms[r][0] + ' • Caçada opcional',
    name,
    huntCard(r) +
      '<h3>' +
      title +
      '</h3><p>' +
      pattern +
      '</p><p><b>' +
      hunters[r][0] +
      '</b> · ' +
      hunters[r][1] +
      '</p><p>' +
      (s.hunts.includes(r)
        ? 'Revanche • 3 fichas e 45 de ouro.'
        : 'Primeira vitória • 15 fichas e 200 de ouro.') +
      ' O posto da campanha não muda.</p>',
    btn('Iniciar caçada', 'play(' + r + ')', 'primary') +
      btn('Voltar ao campo', 'explore(' + r + ')'),
  )
}
function huntStart(s, r, duo = false) {
  if (!canTravel(s, r)) throw Error('Reino indisponível')
  if (duo && !pairReady(s, r)) throw Error('Confronto bloqueado')
  const b = battle(s, r * 36 + 3)
  b.duo = duo
  b.hunt = r
  b.m = {
    ...mission(r * 36 + 3),
    title: gameHunts[r][0] + (duo ? ' e ' + gameHunts[partner(r)][0] : ''),
    type: 5,
  }
  b.type = 5
  b.maxWaves = 3
  return b
}
function huntWave(s, b, crossing = false) {
  const r = crossing ? b.m.r : b.hunt,
    n = crossing ? b.wave - 3 : b.wave
  const count = crossing ? 6 : n === 1 ? 4 : n === 2 ? 5 : 3
  for (let i = 0; i < count; i++) {
    const boss = !crossing && n === 3 && (!i || (b.duo && i === 1))
    const a = (i * 6.283) / count + 1.74 * n
    const species = boss ? (i ? partner(r) : r) : i === 0 ? r : (r + i + n) % 6
    const kind = boss ? 6 + species : [2, 4, 3, 1, 4, 5][species]
    const max = Math.round(
      power(s) *
        (crossing
          ? 230 + 25 * n
          : boss
            ? b.duo
              ? 2100
              : 1850
            : n === 1
              ? 165
              : 218),
    )
    const e = {
      x: 540 + Math.cos(a) * 425,
      y: 383 + Math.sin(a) * 284,
      hp: max,
      max,
      kind,
      species,
      boss,
      trait: boss ? 6 : -1,
      cd: 1.1,
      root: 0,
      dot: 0,
      phase: 1,
      dir: 1,
      walk: 0,
      beats: 0,
    }
    move(b, e, 0, 0, 0)
    b.enemies.push(e)
  }
}
function huntAttack(b, e, t) {
  e.beats++
  const r = e.species
  function zone(x, y, size, time, scale = 1) {
    b.zones.push({ x, y, r: size, t: time, total: time, scale, source: e })
  }
  const angle = Math.atan2(t.y - e.y, t.x - e.x)
  if (!e.boss) {
    zone(t.x, t.y, 52, 1)
    if (r === 0)
      for (let j = 0; j < 4; j++)
        zone(
          t.x + Math.cos(j * 1.571) * 88,
          t.y + Math.sin(j * 1.571) * 88,
          44,
          1.42,
          0.8,
        )
    if (r === 1 && e.beats % 2) {
      flash(b, e, '#86f0ff', 44)
      move(b, e, t.x - e.x, t.y - e.y, dist(e, t) + 56)
    }
    if (r === 2) zone(t.x, t.y, 94, 1.9)
    if (r === 3)
      for (let k of [-1, 1])
        zone(
          t.x + Math.sin(angle) * k * 110,
          t.y - Math.cos(angle) * k * 110,
          49,
          1.1,
        )
    if (r === 4) {
      zone(e.x, e.y, 94, 1.35)
      e.veil = 0.6
      move(b, e, Math.cos(angle + 1.57), Math.sin(angle + 1.57), 130)
    }
    if (r === 5)
      for (let a of b.enemies)
        if (a !== e && dist(e, a) < 295) {
          a.cd -= 0.55
          flash(b, a, '#ffee8e', 18)
        }
    return
  }
  let count = e.phase === 1 ? 4 : 6
  if (r === 0)
    for (let k = 0; k < 4; k++)
      for (let i = 0; i < count; i++) {
        const d = (count - i) * 57
        zone(
          t.x + Math.cos(k * 1.571) * d,
          t.y + Math.sin(k * 1.571) * d,
          51,
          0.8 + i * 0.18,
        )
      }
  if (r === 1)
    for (let j = -6; j <= 6; j++) {
      zone(t.x + j * 80, t.y, 55, 1.2)
      zone(t.x, t.y + j * 80, 48, 1.8)
    }
  if (r === 2)
    for (let j = 0; j < 9; j++)
      zone(
        e.x + Math.cos(angle) * j * 58,
        e.y + Math.sin(angle) * j * 58,
        65,
        1 + j * 0.11,
      )
  if (r === 3)
    b.party.forEach((h, i) => {
      if (h.hp) zone(h.x, h.y, 111, 1.2 + i * 0.32)
    })
  if (r === 4)
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 10; i++) {
        const a = k * Math.PI + i * 0.53 + e.beats
        zone(
          e.x + Math.cos(a) * i * 32,
          e.y + Math.sin(a) * i * 32,
          61,
          0.72 + i * 0.14,
        )
      }
  if (r === 5)
    for (let k = 0; k < count; k++)
      for (let j = 1; j <= 6; j++) {
        const a = angle + (k * 6.283) / count
        zone(e.x + Math.cos(a) * j * 77, e.y + Math.sin(a) * j * 77, 49, 1.28)
      }
  zone(t.x, t.y, 75, 1.36, 1.1)
  if (e.phase === 2) zone(e.x, e.y, 142, 1.95)
}
function rewardHunt(s, b) {
  const r = b.hunt,
    book = b.duo ? s.twins : s.hunts,
    first = !book.includes(r)
  if (first) {
    book.push(r)
    s.fame[r] += 5
  }
  s.gold += first ? (b.duo ? 350 : 200) : 45
  s.fortune.tokens += first ? (b.duo ? 25 : 15) : 3
  for (let i of s.team) s.bond[i]++
  b.newTrophy = first
}
function huntEnd() {
  const won = b.end === 'won',
    r = b.hunt
  save()
  dialog(
    b.m.title,
    won ? 'Caçada concluída' : 'A fera escapou',
    huntCard(r) +
      '<p>' +
      (won
        ? b.newTrophy
          ? b.duo
            ? 'Você recebeu 25 fichas, 350 de ouro e 5 de prestígio.'
            : 'Você recebeu 15 fichas, 200 de ouro e 5 de prestígio.'
          : 'Você recebeu 3 fichas e 45 de ouro.'
        : 'Volte com novos aliados ou prepare uma mistura na botica.') +
      '</p>',
    btn(
      won ? 'Roleta' : 'Tentar de novo',
      won ? 'camp(10)' : 'play(' + r + ',' + b.duo + ')',
      'primary',
    ) +
      btn('Explorar', 'explore(' + r + ')') +
      btn('Bestiário', 'camp(12)') +
      btn('Acampamento', 'camp()'),
  )
}
function stall(a, t) {
  const x = a.x,
    y = a.y
  oval(x, y, 61, 11, '#06111e56')
  rect(x - 42, y - 60, 85, 58, '#523329')
  rect(x - 33, y - 55, 66, 41, '#241d24')
  for (let k = 0; k < 7; k++) {
    const h = 39 - Math.abs(k - 3) * 4
    rect(
      x - 52 + 15 * k,
      y - h - 32,
      15,
      h,
      k % 2 ? '#ffda8d' : a.id ? '#b64538' : '#2e967e',
    )
    rect(
      x - 30 + 10 * k,
      y - 14 - (k % 3) * 4,
      6,
      14 + (k % 3) * 4,
      a.id ? '#ecb35b' : '#7adfa5',
    )
  }
  rect(x - 45, y - 8, 90, 8, '#b87a4a')
  oval(x + 45, y - 30, 6, 8 + Math.sin(t * 4), '#ffcd68')
}

// As seis duplas formam um ciclo. Cada arena mantém o clima do primeiro reino.
const partner = (r) => (r + 1) % 6
const pairReady = (s, r) =>
  canTravel(s, r) &&
  canTravel(s, partner(r)) &&
  s.hunts.includes(r) &&
  s.hunts.includes(partner(r))
const bountyTarget = (i) => (i < 6 ? 12 : i < 9 ? 4 : i < 15 ? 3 : 1)
const bountyPay = (i) => (i < 15 ? 3 : 5)
function claim(s, i) {
  if (
    !Number.isInteger(i) ||
    i < 0 ||
    i >= 33 ||
    s.codex[i] < bountyTarget(i) ||
    s.bounties.includes(i)
  )
    return false
  s.bounties.push(i)
  s.fortune.tokens += bountyPay(i)
  return true
}
function bestiary() {
  const hints = [
    'Luta de perto. Dê um passo atrás quando surgir o círculo.',
    'Atira de longe. Avance pela lateral.',
    'O golpe tem uma área grande. Reserve a esquiva para a marreta.',
    'O segundo selo cai à direita do primeiro.',
    'O bote leva menos de meio segundo. Apare logo que a marca surgir.',
    'Cura um aliado próximo com menos de 70% de vida. Marque-o primeiro.',
  ]
  const groups = [
    ['Patrulhas', foes.map((n, i) => [n, hints[i]])],
    ['Especialistas', tacticsBook],
    ['Criaturas das caçadas', hunters],
    ['Feras dos reinos', gameHunts.map(([n, t, d]) => [n, t + ' · ' + d])],
    [
      'Capitães',
      wardens.map((names, i) => [
        'Guarda de ' + realms[i][0],
        names.join(' • ') +
          '. Observe o poder anunciado sobre cada comandante.',
      ]),
    ],
    [
      'Soberanos',
      realms.map(([n, p, k], r) => [
        k,
        p + ' · ' + traits[(5 + 5 + r) % 6] + '.',
      ]),
    ],
  ]
  let id = 0
  return (
    '<header><h2>Bestiário • ' +
    s.codex.filter(Boolean).length +
    '/33</h2>' +
    btn(
      'Receber recompensas',
      'for(let i=0;i<33;i++)claim(s,i);camp(12)',
      'primary',
      !s.codex.some((n, i) => n >= bountyTarget(i) && !s.bounties.includes(i)),
    ) +
    '</header><p>O quadro registra abates a partir desta edição. Cada contrato paga uma vez. As caçadas continuam disponíveis após a vitória.</p><h3>Feras em dupla • ' +
    s.twins.length +
    '/6</h3><div class="grid roster">' +
    gameHunts
      .map(([name], r) => {
        const j = partner(r),
          ready = pairReady(s, r)
        return card(
          row(huntCard(r) + huntCard(j)) +
            '<h3>' +
            name +
            ' e ' +
            gameHunts[j][0] +
            '</h3><p>' +
            realms[r][0] +
            ' · ' +
            conditions[r][0] +
            '</p>' +
            btn(
              !ready
                ? 'Derrote ambas em separado'
                : s.twins.includes(r)
                  ? 'Revanche • 3 fichas'
                  : 'Desafiar • 25 fichas',
              'play(' + r + ',true)',
              '',
              !ready,
            ),
        )
      })
      .join('') +
    '</div>' +
    groups
      .map(
        ([title, entries]) =>
          '<h3>' +
          title +
          '</h3><div class="grid roster">' +
          entries
            .map(([name, tip], r) => {
              const i = id++,
                n = s.codex[i],
                need = bountyTarget(i)
              const pic =
                i >= 27 ? crown(r) : i >= 15 && i < 21 ? huntCard(r) : ''
              return card(
                row(pic + '<b>' + name + '</b>') +
                  '<p>' +
                  tip +
                  '</p>' +
                  eye(n + ' abate(s) • alvo ' + need) +
                  '<hr>' +
                  btn(
                    s.bounties.includes(i)
                      ? 'Pago'
                      : 'Receber ' + bountyPay(i) + ' fichas',
                    'claim(s,' + i + ');camp(12)',
                    '',
                    n < need || s.bounties.includes(i),
                  ) +
                  (i >= 15 && i < 21
                    ? btn('Caçar', 'huntIntro(' + r + ')', '', !canTravel(s, r))
                    : ''),
              )
            })
            .join('') +
          '</div>',
      )
      .join('')
  )
}
