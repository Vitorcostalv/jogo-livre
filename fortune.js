const spinCost = 5
const prizeLabels = [
  'Personagem',
  'Habilidade',
  'Item único',
  '120 de ouro',
  '7 ervas',
]
const wedges = ['#a46235', '#795ab9', '#137d78', '#536783', '#427642']
const emblems = ['♛', '✦', '◆', '●', '✤']
function initFortune(s) {
  s.fortune ??= {
    tokens: 20,
    rolls: 0,
    miss: 0,
    dry: 0,
    heroes: [],
    powers: [],
    items: [],
    equipped: [],
    magic: -1,
    log: [],
  }
  s.hunts ??= []
  s.codex ??= Array(33).fill(0)
  s.bounties ??= []
  s.twins ??= []
  s.stores ??= Array(12).fill(-1)
  s.stock ??= [0, 0, 0]
  s.potion ??= -1
}
function validateFortune(s) {
  const f = s.fortune
  const integer = (n, max) => Number.isInteger(n) && n >= 0 && n <= max
  const arr = (v, max) => Array.isArray(v) && v.every((n) => integer(n, max))
  const uniq = (v, max) => arr(v, max) && v.length === new Set(v).size
  if (
    !integer(f.tokens, 1e8) ||
    !integer(f.rolls, 1e8) ||
    !integer(f.dry, 3) ||
    !integer(f.miss, 9) ||
    !uniq(f.heroes, 5) ||
    !uniq(f.items, 11) ||
    !uniq(f.powers, 5) ||
    !uniq(f.equipped, 11) ||
    f.equipped.length > 2 ||
    !f.equipped.every((i) => f.items.includes(i)) ||
    !(f.magic === -1 || f.powers.includes(f.magic)) ||
    !Array.isArray(f.log) ||
    f.log.length > 10 ||
    !f.log.every(
      (v) =>
        Array.isArray(v) &&
        v.length === 2 &&
        integer(v[0], 4) &&
        integer(v[1], [5, 5, 11, 0, 0][v[0]]),
    ) ||
    !arr(s.codex, 1e8) ||
    s.codex.length !== 33 ||
    !uniq(s.bounties, 32) ||
    !uniq(s.twins, 5) ||
    !uniq(s.hunts, 5) ||
    !Array.isArray(s.stores) ||
    s.stores.length !== 12 ||
    !s.stores.every((n) => integer(n + 1, 1e7)) ||
    !arr(s.stock, 10000) ||
    s.stock.length !== 3 ||
    !integer(s.potion + 1, 3)
  )
    throw Error('Inventário inválido')
}
const owns = (s, i) => s.fortune?.equipped.includes(i)
const pools = (f) =>
  [f.heroes, f.powers, f.items].map((taken, i) =>
    Array.from({ length: [6, 6, 12][i] }, (_, j) => j).filter(
      (v) => !taken.includes(v),
    ),
  )
function odds(f) {
  const left = pools(f)
  if (!left.some((v) => v.length)) return [0, 0, 0, 0, 0]
  if (f.miss >= 9 && left[0].length) return [100, 0, 0, 0, 0]
  const weights = [15, 15, 25].map((w, k) => (left[k].length ? w : 0))
  const remaining = weights.reduce((a, b) => a + b, 0)
  // Mantém a chance total de um exclusivo mesmo se uma coleção acabar.
  return [
    ...weights.map((w) => (w * (f.dry >= 3 ? 100 : 55)) / remaining),
    ...(f.dry >= 3 ? [0, 0] : [25, 20]),
  ]
}
function randomUnit() {
  return crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296
}
function drawPrize(s, random = randomUnit) {
  const f = s.fortune,
    chances = odds(f)
  if (f.tokens < spinCost || !chances.some(Boolean)) return null
  let m = random() * 100,
    k = 0
  while (k < 4 && m >= chances[k]) m -= chances[k++]
  if (!chances[k]) k = chances.findLastIndex((v) => v > 0)
  const options = pools(f)[k]
  const i = k < 3 ? options[Math.floor(random() * options.length)] : 0
  f.tokens -= spinCost
  f.rolls++
  f.dry = k < 3 ? 0 : f.dry + 1
  f.miss = k === 0 || f.heroes.length === 6 ? 0 : f.miss + 1
  if (k === 0) {
    f.heroes.push(i)
    s.met.push(i + 18)
  }
  if (k === 1) f.powers.push(i)
  if (k === 2) f.items.push(i)
  if (k === 3) s.gold += 120
  if (k === 4) s.herb += 7
  f.log.unshift([k, i])
  f.log = f.log.slice(0, 10)
  return [k, i]
}
function toggleGear(s, i) {
  const f = s.fortune
  if (!f.items.includes(i)) return
  if (owns(s, i)) f.equipped.splice(f.equipped.indexOf(i), 1)
  else if (f.equipped.length < 2) f.equipped.push(i)
}
function prizeTitle(k, i) {
  return k === 0
    ? cast[18 + i][0]
    : k === 1
      ? summons[i][0]
      : k === 2
        ? treasures[i][0]
        : prizeLabels[k]
}
function prizeDetail(k, i) {
  return k === 0
    ? face(i + 18, 'big') +
        '<p>' +
        classes[cast[18 + i][1]][0] +
        ' · ' +
        cast[i + 18][3] +
        '</p><p>Já está disponível no Grupo.</p>'
    : k < 3
      ? lootIcon(k, i, 'reveal') +
        '<p>' +
        (k === 1 ? summons : treasures)[i][1] +
        '</p><p>Equipe em Coleção.</p>'
      : '<p>Recompensa adicionada à bolsa.</p>'
}
function roulette() {
  const f = s.fortune,
    weights = odds(f),
    left = pools(f),
    done = !weights.some(Boolean)
  let start = 0
  const stops = [],
    icons = [],
    lines = []
  for (let k = 0; k < 5; k++) {
    let probability = weights[k],
      width = probability * 3.6,
      mid = start + width / 2
    if (width) {
      stops.push(wedges[k] + ' ' + start + 'deg ' + (start + width) + 'deg')
      icons.push(
        '<span class="glyph" style="--angle:' +
          mid +
          'deg">' +
          emblems[k] +
          '</span>',
      )
    }
    lines.push(
      '<div class="chance"><i style="background:' +
        wedges[k] +
        '">' +
        emblems[k] +
        '</i><span>' +
        prizeLabels[k] +
        (k < 3 ? '<small> · ' + left[k].length + ' restantes</small>' : '') +
        '</span><b>' +
        probability.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) +
        '%</b></div>',
    )
    start += width
  }
  return (
    '<div class="split"><div class="card center">' +
    eye('Roleta das Marés') +
    '<h2>O astrolábio</h2><div class="dial"><div class="wheel" id="wheel" style="background:conic-gradient(' +
    (done ? '#42655c,#162d35' : stops.join(',')) +
    ')">' +
    icons.join('') +
    '</div><div class="hub">✵</div><div class="needle">▼</div></div><div id="spinUI"><h3>◈ ' +
    f.tokens +
    ' fichas</h3>' +
    btn(
      done ? 'Coleção completa' : 'Girar • 5 fichas',
      'spin()',
      'primary',
      done || f.tokens < 5,
    ) +
    '</div></div><div class="stack">' +
    card(
      eye('Próximo giro • ' + f.rolls + ' realizados') +
        lines.join('') +
        '<hr><p>Um exclusivo até o quarto giro. Um personagem até o décimo, enquanto houver algum disponível.</p><p>' +
        (done
          ? 'Você encontrou todos os exclusivos.'
          : 4 -
            f.dry +
            ' giro(s) até um exclusivo garantido.' +
            (left[0].length
              ? ' Até ' + (10 - f.miss) + ' giro(s) para um personagem.'
              : '')) +
        '</p>' +
        btn('Ver coleção', 'camp(11)'),
    ) +
    card(
      eye('Como obter fichas') +
        '<p>Você começa com 20. Ganhe 1 por posto e mais 4 por missão concluída. Explore baús e vença as feras dos reinos.</p><small>Sem dinheiro real. As chances básicas são 15% de personagem, 15% de habilidade, 25% de item, 25% de ouro e 20% de ervas. Cada exclusivo só sai uma vez. O peso de uma categoria esgotada passa para as outras categorias exclusivas, proporcionalmente. Dentro de uma categoria, todos os prêmios restantes têm a mesma chance.</small>',
    ) +
    '</div></div><hr>' +
    card(
      eye('Últimos giros') +
        (f.log
          .map(
            ([k, i]) =>
              '<span class="chip">' +
              emblems[k] +
              ' ' +
              prizeTitle(k, i) +
              '</span>',
          )
          .join('') || 'Ainda não houve giros.'),
    )
  )
}
function spin() {
  const wheel = $('wheel'),
    ui = $('spinUI')
  if (!wheel || wheel.dataset.busy) return
  const weights = odds(s.fortune),
    prize = drawPrize(s)
  if (!prize) return
  save()
  wheel.dataset.busy = '1'
  const [k, i] = prize
  const center = weights.slice(0, k).reduce((a, b) => a + b, 0) + weights[k] / 2
  const seconds = matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 0.08
    : 2.6
  wheel.style.transition =
    'transform ' + seconds + 's cubic-bezier(.12,.64,.08,1)'
  wheel.style.transform = 'rotate(' + (1800 - center * 3.6) + 'deg)'
  ui.innerHTML = '<p>◈ ' + s.fortune.tokens + ' fichas restantes</p>'
  setTimeout(
    () => {
      if (!wheel.isConnected) return
      camp(10)
      const overlay = document.createElement('div')
      overlay.className = 'overlay'
      overlay.id = 'reward'
      overlay.innerHTML =
        '<div class="panel center">' +
        eye(prizeLabels[k]) +
        '<h2>' +
        prizeTitle(k, i) +
        '</h2>' +
        prizeDetail(k, i) +
        row(
          btn('Continuar', "$('reward').remove()", 'primary') +
            btn(
              k === 0 ? 'Grupo' : 'Coleção',
              k === 0
                ? 'focusRoster(' + (18 + i) + ')'
                : k <= 2
                  ? 'showPrize(' + k + ',' + i + ')'
                  : 'camp(11)',
            ),
        ) +
        '</div>'
      app.appendChild(overlay)
    },
    seconds * 1000 + 60,
  )
}
function collection() {
  const f = s.fortune
  return (
    '<header><h2>Coleção • ' +
    (f.heroes.length + f.powers.length + f.items.length) +
    '/24</h2>' +
    btn('Roleta das Marés', 'camp(10)', 'primary') +
    '</header><h3>Viajantes</h3><div class="grid roster">' +
    cast
      .slice(18)
      .map(([n, c], i) =>
        card(
          row(
            face(i + 18) +
              '<div><strong>' +
              n +
              '</strong><br>' +
              classes[c][0] +
              '</div>',
          ) +
            '<hr>' +
            btn(
              f.heroes.includes(i) ? 'Ver no grupo' : 'Na roleta',
              f.heroes.includes(i)
                ? 'focusRoster(' + (18 + i) + ')'
                : 'camp(10)',
            ),
        ),
      )
      .join('') +
    '</div><hr><h3>Habilidades</h3><p>Equipe uma para substituir R. Desequipe para voltar à técnica de classe.</p><div class="grid roster">' +
    summons
      .map(([n, d], i) =>
        card(
          lootIcon(1, i, f.powers.includes(i) ? 'earned' : 'dormant') +
            '<b>' +
            n +
            '</b><p>' +
            d +
            '</p>' +
            btn(
              f.magic === i
                ? 'Desequipar'
                : f.powers.includes(i)
                  ? 'Equipar em R'
                  : 'Na roleta',
              f.powers.includes(i)
                ? 's.fortune.magic=' +
                    (f.magic === i ? -1 : i) +
                    ';showPrize(1,' +
                    i +
                    ')'
                : 'camp(10)',
              f.magic === i ? 'on' : '',
            ),
        ),
      )
      .join('') +
    '</div><hr><h3>Itens únicos • ' +
    f.equipped.length +
    '/2 equipados</h3><div class="grid roster">' +
    treasures
      .map(([n, d], i) =>
        card(
          lootIcon(2, i, f.items.includes(i) ? 'earned' : 'dormant') +
            '<b>' +
            n +
            '</b><p>' +
            d +
            '</p>' +
            btn(
              owns(s, i)
                ? 'Desequipar'
                : f.items.includes(i)
                  ? 'Equipar'
                  : 'Na roleta',
              f.items.includes(i)
                ? 'toggleGear(s,' + i + ');showPrize(2,' + i + ')'
                : 'camp(10)',
              owns(s, i) ? 'on' : '',
              !owns(s, i) && f.items.includes(i) && f.equipped.length >= 2,
            ),
        ),
      )
      .join('') +
    '</div>'
  )
}
function skillName(s) {
  return s.fortune?.magic >= 0
    ? summons[s.fortune.magic][0]
    : arts[s.c][s.style][0]
}
function invoke(s, b) {
  const p = b.p,
    k = s.fortune.magic,
    living = b.enemies.filter((e) => e.hp > 0)
  const damage = (e, x) => hit(b, e, x * power(s), '#fedca2')
  if (!living.length && ![1, 4].includes(k)) return false
  if (k === 0)
    for (const e of living.slice(0, 6)) {
      damage(e, 98)
      e.root = 2
      flash(b, e, '#ddaaff', 74)
    }
  if (k === 1) {
    const fallen = b.party.find((a) => a.hp <= 0)
    for (let a of b.party) heal(b, a, a.max * 0.35, a === fallen)
  }
  if (k === 2)
    for (let e of living) {
      e.shield = false
      e.root = 4
      damage(e, 46)
      flash(b, e, '#a5eaff', 65)
    }
  if (k === 3) {
    p.inv = Math.max(p.inv, 2)
    for (let e of living) {
      toward(b, e, p, -175)
      damage(e, 75)
    }
  }
  if (k === 4) {
    for (let a of b.party) a.inv = Math.max(2.6, a.inv)
    b.fury = Math.max(b.fury, 7)
  }
  if (k === 5)
    for (let e of living)
      if (dist(p, e) < 390) {
        damage(e, 84)
        e.dot = 7
        heal(b, p, p.max * 0.055)
      }
  p.cast = 0.4
  flash(b, p, '#ffd883', 246)
  cue(b, 'ember')
  return true
}

function lootIcon(k, i, mode) {
  const id = k === 1 ? 12 + i : i
  return (
    '<i class="loot ' +
    mode +
    '" data-treasure="' +
    id +
    '" style="background-position:' +
    (id % 6) * 20 +
    '% ' +
    Math.floor(id / 6) * 50 +
    '%" aria-hidden="true"></i>'
  )
}
function showPrize(k, i) {
  camp(11)
  const id = k === 1 ? 12 + i : i
  const card = document
    .querySelector('[data-treasure="' + id + '"]')
    ?.closest('.card')
  card?.scrollIntoView({ block: 'center' })
  card?.classList.add('located')
}
function focusRoster(i) {
  camp(1)
  const target = document.querySelectorAll('.roster .card')[i]
  target?.scrollIntoView({ block: 'center' })
  target?.classList.add('located')
}

function activeLoot() {
  const f = s.fortune
  const slots = f.equipped.map((i) => [2, i])
  if (f.magic >= 0) slots.unshift([1, f.magic])
  if (!slots.length) return ''
  return (
    eye('Em uso') +
    row(
      slots
        .map(
          ([k, i]) =>
            '<button class="loadout" onclick="showPrize(' +
            k +
            ',' +
            i +
            ')">' +
            lootIcon(k, i, 'mini') +
            '<span>' +
            (k === 1 ? 'R • ' : '') +
            prizeTitle(k, i) +
            '</span></button>',
        )
        .join(''),
    ) +
    '<hr>'
  )
}
