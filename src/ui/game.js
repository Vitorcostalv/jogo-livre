const $ = (id) => document.getElementById(id),
  app = $('app'),
  slots = ['seis-mares-v1', 'seis-mares-v1-b', 'seis-mares-v1-c']
let slot = slots[0]
try {
  const lastSlot = localStorage.getItem('mares-selected')
  if (slots.includes(lastSlot)) slot = lastSlot
} catch {}
let s,
  b,
  active = false,
  keys = {},
  queued = {},
  touch = {},
  stick = [0, 0],
  last = 0,
  selected = 0,
  timeout
function note(t) {
  clearTimeout(timeout)
  $('notice').textContent = t
  timeout = setTimeout(() => ($('notice').textContent = ''), 2700)
}
function save() {
  const unlocked = milestones(s)
  if (unlocked.length > 2)
    note(
      '✦ ' +
        unlocked.length +
        ' novas conquistas. Veja seus títulos e livros em Conquistas.',
    )
  else if (unlocked.length)
    note(
      '✦ ' +
        unlocked
          .map(
            (i) =>
              feats[i][0] +
              (feats[i][6] === undefined
                ? ''
                : ' • Livro ' + volumes[feats[i][6]][0]),
          )
          .join(' · '),
    )
  try {
    localStorage.setItem(slot, JSON.stringify(s))
  } catch {
    note('Sem acesso ao armazenamento. Exporte sua partida.')
  }
}
function clean(t) {
  return (
    String(t)
      .replace(/[^\p{L}0-9 ._-]/gu, '')
      .trim()
      .slice(0, 22) || 'Viajante'
  )
}
function parse(raw) {
  const a = JSON.parse(raw)
  if (a?.version === 1) {
    a.memories ??= cast.map(() => 0)
    a.evenings ??= 0
  }
  if (
    !a ||
    a.version !== 1 ||
    !Number.isInteger(a.c) ||
    !classes[a.c] ||
    a.n > goal ||
    a.post >= posts ||
    a.level < 1 ||
    a.level > 500 ||
    a.xp > 100000 ||
    a.team.length > 3 ||
    new Set(a.team).size !== a.team.length
  )
    throw Error()
  migrateWorld(a)
  validateWorld(a)
  if (!Number.isInteger(a.decor) || a.decor < 0 || a.decor > 3) a.decor = 0
  const template = start(0, '')
  for (const key of Object.keys(template)) {
    const v = a[key]
    if (typeof v !== typeof template[key]) throw Error()
    if (
      typeof v === 'number' &&
      (!Number.isFinite(v) ||
        v < (key === 'spouse' ? -1 : 0) ||
        (key !== 'time' && !Number.isInteger(v)))
    )
      throw Error()
    if (
      Array.isArray(template[key]) &&
      (!Array.isArray(v) ||
        (template[key].length && template[key].length !== v.length) ||
        (key === 'ecology' ? v.flat() : v).some(
          (i) => !Number.isInteger(i) || i < 0,
        ))
    )
      throw Error()
  }
  if (
    !Array.isArray(a.team) ||
    !Array.isArray(a.met) ||
    !Array.isArray(a.choices) ||
    a.met.length > cast.length ||
    a.choices.length !== a.reigns.length ||
    a.skills.some((x) => x > 5) ||
    a.dates.some((x) => x > 3) ||
    a.stories.some((x) => x > 3)
  )
    throw Error()
  if (
    [...a.team, ...a.met].some((i) => !cast[i]) ||
    a.spouse >= cast.length ||
    a.choices.some((i) => i > 1) ||
    a.choices.length > 6 ||
    a.ecology.some(
      (v) => !Array.isArray(v) || v.length !== 3 || v.some((i) => i > 50),
    )
  )
    throw Error()
  if (
    a.memories.some((v) => v > 2) ||
    a.gear > 20 ||
    a.armor > 20 ||
    a.choices.length > 6 ||
    new Set(a.met).size !== a.met.length
  )
    throw Error()
  a.name = clean(a.name)
  return a
}
function backup() {
  const el = document.createElement('a')
  el.href = URL.createObjectURL(
    new Blob([JSON.stringify(s)], { type: 'application/json' }),
  )
  el.download = 'mares-' + s.n + '-' + s.post + '.json'
  el.click()
  setTimeout(() => URL.revokeObjectURL(el.href), 5000)
}
$('file').onchange = async (e) => {
  try {
    let data = parse(await e.target.files[0].text())
    if (replaceGame('importar esta partida')) {
      s = data
      camp()
    }
  } catch {
    note('Não foi possível abrir esse arquivo de partida.')
  }
  e.target.value = ''
}
const btn = (t, fn, cl = '', off = false) =>
  '<button class="' +
  cl +
  '" ' +
  (off ? 'disabled' : '') +
  ' onclick="' +
  fn +
  '">' +
  t +
  '</button>'
const pic = (i, cl = '') =>
  '<i class="pic ' +
  cl +
  '" style="background-position:' +
  (i % 3) * 50 +
  '% ' +
  Math.floor(i / 3) * 50 +
  '%"></i>'
const row = (t) => '<div class="row">' + t + '</div>',
  card = (t) => '<section class="card">' + t + '</section>',
  eye = (t) => '<div class="eyebrow">' + t + '</div>'
const meter = (f) =>
  '<div class="meter"><i style="width:' +
  limit(f * 100, 0, 100) +
  '%"></i></div>'
function page(t) {
  active = false
  app.innerHTML = '<div class="wrap">' + t + '</div>'
  window.scrollTo(0, 0)
}
function dialog(tag, title, body, actions) {
  page(
    '<div class="panel">' +
      eye(tag) +
      '<h2>' +
      title +
      '</h2>' +
      body +
      row(actions) +
      '</div>',
  )
}
function title() {
  music('tide')
  active = false
  app.innerHTML =
    '<section class="title"><div>' +
    eye('Crônicas do Farol • 3D') +
    '<h1>As Seis<span>Marés</span></h1><div class="ornament">✦</div><div class="stack">' +
    (s
      ? btn('Continuar • Nv. ' + s.level, 'camp()', 'primary') +
        btn('Ir à cidade', 'streets(s.lastCity??s.where)')
      : '') +
    btn('Nova jornada', 'create(0)', s ? '' : 'primary') +
    btn('Partidas • Espaço ' + (slots.indexOf(slot) + 1), 'saveList()') +
    btn('Importar partida', "$('file').click()") +
    btn('Ver abertura', 'intro(true)') +
    btn(soundText(), 'toggleMusic()', 'sound') +
    '</div></div></section>'
}
function create(i) {
  const name = clean($('name')?.value || 'Viajante'),
    c = classes[i]
  selected = i
  page(
    '<header><h2>Escolha sua classe</h2>' +
      btn('Voltar', 'title()') +
      '</header><div class="split"><div class="grid">' +
      classes
        .map((v, j) =>
          btn(
            pic(j) + '<span>' + v[0] + '</span>',
            'create(' + j + ')',
            'pick ' + (i === j ? 'on' : ''),
          ),
        )
        .join('') +
      '</div>' +
      card(
        eye('Classe 0' + (i + 1)) +
          '<h2>' +
          c[0] +
          '</h2><p>♥ ' +
          c[2] +
          ' de vida · Alcance ' +
          c[3] +
          '</p><h3>' +
          c[5] +
          '</h3><p>' +
          c[7] +
          '</p><p>Especial • <b>' +
          c[6] +
          '</b></p><label>Seu nome<input maxlength="22" id="name" value="' +
          name +
          '"></label>' +
          btn('Iniciar aventura', 'begin()', 'primary'),
      ) +
      '</div>',
  )
}
function begin() {
  if (!replaceGame('iniciar uma nova jornada')) return
  s = migrateWorld(start(selected, clean($('name').value)))
  save()
  intro()
}
function prologue() {
  dialog(
    'Prólogo • A dívida',
    'A lâmpada acesa',
    '<p>Uma onda do tamanho de uma serra parou a um palmo da sua janela. Você acordou segurando uma lâmpada e um bilhete escrito com sal.</p><h3>“Se você ainda lembra de mim, não acenda o farol.”</h3><p>A assinatura se desfez. Lá fora, dois viajantes montaram acampamento. Lia tem um mapa e Bento carrega no escudo o desenho da sua lâmpada.</p><p>Recrute seus primeiros aliados antes de partir.</p>',
    btn('Entrar na cidade', 'streets()', 'primary') +
      btn('Encontrar Lia e Bento', 'camp(1)') +
      btn('Recrutar os dois e partir', 'readyParty()'),
  )
}
const tabs = [
  'Jornada',
  'Grupo',
  'Talentos',
  'Mercado',
  'Casa',
  'Crônicas',
  'Opções',
  'Mapa',
  'Ordens',
  'Notícias',
  'Roleta',
  'Coleção',
  'Bestiário',
  'Livros',
  'Conquistas',
]
function camp(tab = 0) {
  music(tab === 4 ? 'hearth' : 'tide')
  if (pendingCrown(s)) return decision()
  save()
  b = null
  const m = { ...mission(missionId(s)), type: currentTask(s) },
    c = classes[s.c]
  const head =
    '<header>' +
    row(
      pic(s.c) +
        '<div><strong>' +
        s.name +
        (s.library.title < 0 ? '' : ' · ♛ ' + feats[s.library.title][1]) +
        '</strong><br>' +
        c[0] +
        ' • Nv. ' +
        s.level +
        '</div>',
    ) +
    row(
      '<b>◆ ' +
        s.gold +
        ' ouro</b><em>✤ ' +
        s.herb +
        ' ervas</em><b>◈ ' +
        s.fortune.tokens +
        ' fichas</b>',
    ) +
    '</header>' +
    (tab === 0 || tab === 1 ? nextStep(tab) : '') +
    '<nav>' +
    tabs
      .map((t, i) =>
        btn(
          t +
            (i === 14 && tab !== 14 && s.library.unread.length
              ? ' ✦ ' + s.library.unread.length
              : ''),
          'camp(' + i + ')',
          tab === i ? 'on' : '',
        ),
      )
      .join('') +
    '</nav>'
  page(
    head +
      [
        journey,
        roster,
        talents,
        shop,
        home,
        journal,
        options,
        atlas,
        ordersPanel,
        bulletin,
        roulette,
        collection,
        bestiary,
        spellShelf,
        honors,
      ][tab](m),
  )
}
function journey(m) {
  const eco = s.ecology[m.r],
    complete = s.n === goal
  return (
    '<div class="split"><div class="stack"><div class="scene card panorama" style="--h:' +
    (m.r % 2) * 100 +
    '%;--v:' +
    Math.floor(m.r / 2) * 50 +
    '%">' +
    eye('Reino ' + (m.r + 1) + ' • ' + m.land[0]) +
    '<h2>' +
    (complete ? 'Depois da maré' : m.area) +
    '</h2>' +
    row(
      btn(
        complete ? 'Ver final' : 'Ver grupo',
        complete ? 'ending()' : 'camp(1)',
        'primary',
      ) +
        btn('Andar pela cidade', 'streets()', 'primary') +
        btn('Explorar', 'explore(s.where)') +
        btn('Viajar', 'camp(7)'),
    ) +
    '</div>' +
    card(
      eye('Capítulo ' + (Math.floor(Math.min(s.n, 215) / 6) + 1) + ' de 36') +
        '<p>' +
        m.story +
        '</p>' +
        (s.n && s.lastPage >= 0
          ? '<p><em>' + discovery(s.lastPage) + '</em></p>'
          : '') +
        row(
          realms
            .map(
              (r, i) =>
                '<small>' +
                (s.reigns.includes(i) ? '✓ ' : i === m.r ? '◆ ' : '◇ ') +
                r[0] +
                '</small>',
            )
            .join(' · '),
        ),
    ) +
    (!complete ? planPanel(m) : '') +
    (s.rumors.some(Boolean)
      ? btn(
          'Notícias • ' + s.rumors.filter(Boolean).length + ' pedidos de ajuda',
          'camp(9)',
        )
      : '') +
    '</div><div class="stack">' +
    card(
      eye('Missão ' + Math.min(s.n + 1, 216) + ' / 216') +
        '<h3>' +
        (complete ? 'O mar se acalma' : m.title) +
        '</h3>' +
        (complete
          ? 'A jornada terminou.'
          : '<p>' +
            tasks[m.type] +
            ' e vença ' +
            (hasSiege(s, m)
              ? 'nove ondas. A travessia começa na quarta onda.'
              : s.n
                ? 'seis ondas. Após a terceira, o objetivo pode mudar.'
                : 'três ondas em cada posto.') +
            '</p>' +
            meter(s.post / posts) +
            '<small>' +
            s.post +
            ' de ' +
            posts +
            ' postos • ' +
            (m.k === 5 && m.ch === 5 ? m.land[2] : wardens[m.r][m.ch]) +
            '</small>') +
        '<hr>' +
        eye('Grupo • ' + (1 + s.team.length) + '/4') +
        row(pic(s.c) + s.team.map((i) => face(i)).join('')) +
        (!s.team.length ? '<p>Há aliados disponíveis no grupo.</p>' : '') +
        '<hr>' +
        activeLoot() +
        eye('Experiência • ' + s.xp + ' / ' + (80 + s.level * 30)) +
        meter(s.xp / (80 + s.level * 30)) +
        btn('Talentos • ' + points() + ' pontos', 'camp(2)'),
    ) +
    card(
      eye('Vida em ' + m.land[0]) +
        '<small>' +
        eco[0] +
        ' lebres · ' +
        eco[1] +
        ' lobos · ' +
        eco[2] +
        ' plantas</small>',
    ) +
    '</div></div>'
  )
}
function roster() {
  return (
    '<h2>Companhia</h2><p>Você e até três aliados. Cada posto vencido juntos vale um ponto de vínculo. Abra as histórias para ganhar novas cenas e fortalecer os aliados.</p><div class="grid roster">' +
    cast
      .map(([name, c, love, title], i) => {
        let has = s.met.includes(i),
          inTeam = s.team.includes(i)
        return card(
          row(
            face(i) +
              '<div><strong>' +
              name +
              (love ? ' ♡' : '') +
              '</strong><br><small>' +
              classes[c][0] +
              '</small></div>',
          ) +
            '<hr>' +
            (available(s, i)
              ? '<p>' +
                title +
                '<br><small>Vínculo ' +
                s.bond[i] +
                ' • História ' +
                s.stories[i] +
                '/3</small></p><div class="stack">' +
                btn(
                  inTeam
                    ? 'Deixar no acampamento'
                    : has
                      ? 'Levar no grupo'
                      : 'Recrutar',
                  'recruit(s,' + i + ');camp(1)',
                  has ? '' : 'primary',
                  s.orders.some((o) => o[0] === i) ||
                    (has && !inTeam && s.team.length === 3),
                ) +
                btn('Conversar', 'talk(' + i + ')', '', !has) +
                (has ? trailAction(i) : '') +
                '</div>'
              : i < 9
                ? '<small>Chega após a missão ' + joins[i] + '.</small>'
                : i >= 18
                  ? btn('Na roleta', 'camp(10)')
                  : btn(
                      'Procurar em ' + realms[origins[i - 9]][0],
                      'explore(' + origins[i - 9] + ')',
                    )),
        )
      })
      .join('') +
    '</div>'
  )
}
function talk(i) {
  const a = cast[i],
    phase = s.stories[i],
    date = s.dates[i],
    need = [0, 3, 8][phase]
  let body = face(i, 'big') + '<h3>' + a[3] + '</h3>'
  for (let j = 0; j < phase; j++) body += '<p>' + a[4 + j] + '</p>'
  let actions = ''
  if (phase < 3)
    actions = btn(
      s.bond[i] < need ? 'Vínculo necessário • ' + need : 'Ouvir a história',
      'story(s,' + i + ');save();talk(' + i + ')',
      'primary',
      s.bond[i] < need,
    )
  else if (a[2]) {
    if (date) body += '<p><em>' + [...outings[i], a[7]][date - 1] + '</em></p>'
    if (s.spouse === i) body += '<p>' + a[8] + '</p>'
    else if (s.spouse < 0) {
      if (date < 3)
        actions = btn(
          'Encontro • ' + dateCost(s, i) + ' ervas e vínculo ' + (8 + 4 * date),
          'dateWith(s,' + i + ');save();talk(' + i + ')',
          'primary',
          s.herb < dateCost(s, i) || s.bond[i] < 8 + 4 * date,
        )
      else
        actions = btn(
          s.house ? 'Pedir em casamento' : 'Compre uma casa para casar',
          'wedding(' + i + ')',
          'primary',
          !s.house,
        )
    }
  }
  if (phase === 3) {
    if (s.memories[i])
      body +=
        '<hr><b>' +
        keepsakes[i] +
        '</b><p>' +
        personal[i][s.memories[i]] +
        '</p>'
    else if (s.bond[i] >= 25) {
      body += '<hr><p>' + personal[i][0] + '</p>'
      for (let j of [1, 2])
        actions += btn(
          personal[i][j] + (j === 1 ? ' • 250 ouro' : ' • 20 ervas'),
          'memory(' + i + ',' + j + ')',
        )
    } else body += '<p>Desfecho pessoal • alcance vínculo 25.</p>'
  }
  dialog(
    a[0] + ' • Vínculo ' + s.bond[i],
    a[0],
    body,
    actions + btn('Voltar', 'camp(1)'),
  )
}
function wedding(i) {
  if (!marry(s, i)) return
  save()
  dialog(
    'Casamento',
    'Duas chaves',
    face(i, 'big') +
      '<p>' +
      cast[i][0] +
      ' segura sua mão. As alianças foram feitas com o bronze de um sino que nunca mais vai cobrar uma dívida. Ao anoitecer vocês atravessam a porta de casa juntos.</p>',
    btn('Entrar', 'camp(4)', 'primary'),
  )
}
function home() {
  let a = cast[s.spouse]
  return (
    '<div class="scene card home">' +
    eye('Vila do Farol') +
    '<h2>Casa das Hortênsias</h2>' +
    (!s.house
      ? btn(
          'Comprar mobiliada • ' + price + ' ouro',
          "buy(s,'house');camp(4)",
          'primary',
          s.gold < price,
        )
      : row(
          btn('Entrar na casa', 'inside()', 'primary') +
            btn('Descansar', 'rest()') +
            (a ? btn('Conversar com ' + a[0], 'talk(' + s.spouse + ')') : ''),
        )) +
    '</div>' +
    card(
      !s.house
        ? 'Cama de casal, lareira, mesa para dois e uma pequena biblioteca.'
        : (a
            ? row(
                face(s.spouse) +
                  '<div><strong>' +
                  a[0] +
                  ' mora aqui com você.</strong><br>' +
                  a[8] +
                  '</div>',
              )
            : 'Você mora aqui. Um futuro cônjuge se mudará para cá.') +
            '<hr>Descansar aumenta a vida máxima em 18% por ' +
            (a ? 6 : 3) +
            ' postos. Bônus restante • ' +
            s.feast +
            (a
              ? '<hr>' +
                eye('Momentos a dois • ' + s.evenings) +
                row(
                  domestic
                    .map((x, i) => btn(x[0], 'atHome(' + i + ')'))
                    .join(''),
                )
              : ''),
    )
  )
}
function rest() {
  s.feast = s.spouse >= 0 ? 6 : 3
  s.time += 30
  camp(4)
  note('Você acordou com energia renovada.')
}
function points() {
  return s.level - 1 - s.skills.reduce((a, b) => a + b, 0)
}
function talents() {
  const c = classes[s.c],
    list = [
      ['Domínio', '+7% de dano básico'],
      [c[5], '−0,42 s na recarga da técnica e −1 s na especial'],
      [special[s.c], bonus[s.c] + ' e +6% de dano das habilidades'],
      ['Vigor', '+6% de vida base'],
      ['Passos leves', '−0,17 s na esquiva'],
      ['Alquimia', '+5% de cura por erva'],
    ]
  return (
    '<h2>' +
    c[0] +
    '</h2>' +
    (s.fortune.magic >= 0
      ? card(
          lootIcon(1, s.fortune.magic, 'earned') +
            'R • ' +
            skillName(s) +
            ' · Escolha uma técnica abaixo para voltar à classe.',
        )
      : '') +
    btn(
      s.library.book < 0 ? 'Abrir livros' : 'F • ' + volumes[s.library.book][0],
      'camp(13)',
    ) +
    charms() +
    card(
      eye('Habilidade ativa • R') +
        '<div class="grid two">' +
        arts[s.c]
          .map(([n, d], i) =>
            btn(
              n + '<br><small>' + d + '</small>',
              's.style=' + i + ';s.fortune.magic=-1;camp(2)',
              s.style === i && s.fortune.magic === -1 ? 'on' : '',
            ),
          )
          .join('') +
        '</div><p>Use G para aparar. Um bloqueio no instante certo reduz a recarga de R. Cada relíquia também reduz o intervalo.</p>',
    ) +
    '<p>' +
    points() +
    ' pontos disponíveis. Dois pontos liberam o próximo talento do ramo.</p><div class="grid two">' +
    ['Combate', 'Sobrevivência']
      .map((t, j) =>
        card(
          eye(t) +
            list
              .slice(3 * j, 3 * j + 3)
              .map(([title, effect], k) => {
                let i = 3 * j + k,
                  l = s.skills[i],
                  locked = k && s.skills[i - 1] < 2
                return (
                  '<h3>' +
                  title +
                  '</h3><p>' +
                  effect +
                  '</p>' +
                  meter(l / 5) +
                  btn(
                    (locked ? 'Bloqueado' : 'Investir') + ' • ' + l + '/5',
                    'spend(s,' + i + ');camp(2)',
                    '',
                    locked || l === 5 || points() < 1,
                  ) +
                  '<hr>'
                )
              })
              .join(''),
        ),
      )
      .join('') +
    '</div>'
  )
}
function shop() {
  return (
    stockView() +
    '<h2>Mercado da estrada</h2><p>Caravana em ' +
    realms[s.caravan][0] +
    ' · Prestígio local ' +
    s.fame[s.where] +
    ' · Desconto ' +
    discount(s) +
    '%</p><div class="grid roster">' +
    [
      ['gear', 'Arma', '+4% de dano base'],
      ['armor', 'Armadura', '+4% de vida base'],
      ['herb', 'Erva', 'Para curas e encontros'],
    ]
      .map(([k, t, d]) => {
        let cost = quote(s, k),
          max = k !== 'herb' && s[k] >= 20
        return card(
          eye(t) +
            '<h3>' +
            s[k] +
            (k === 'herb' ? ' na bolsa' : ' / 20') +
            '</h3><p>' +
            d +
            '</p>' +
            btn(
              max ? 'Máximo' : 'Comprar • ' + cost,
              "buy(s,'" + k + "');camp(3)",
              'primary',
              s.gold < cost || max,
            ),
        )
      })
      .join('') +
    '</div>'
  )
}
function journal() {
  return (
    '<h2>Crônicas</h2><p>' +
    s.kills +
    ' inimigos vencidos • ' +
    Math.floor(s.time / 60) +
    ' minutos no mundo</p><div class="stack">' +
    realms
      .map((r, i) =>
        card(
          eye('Reino ' + (i + 1)) +
            (s.tracks[i] > 0 || s.where === i ? crown(i) : '') +
            '<h3>' +
            r[0] +
            ' • ' +
            r[1] +
            '</h3>' +
            (s.tracks[i] === 0 && s.where !== i
              ? 'Ainda não explorado'
              : r[4]
                  .split('|')
                  .map((t, j) =>
                    j * 6 <= progressIn(s, i)
                      ? '<p><b>' +
                        r[3].split('|')[j] +
                        '</b> — ' +
                        t +
                        '</p><ol>' +
                        reports[i * 6 + j]
                          .slice(0, limit(progressIn(s, i) - j * 6, 0, 6))
                          .map((line) => '<li>' + line + '</li>')
                          .join('') +
                        '</ol>'
                      : '',
                  )
                  .join('') +
                (s.reigns.includes(i)
                  ? '<em>' + r[6 + s.choices[s.reigns.indexOf(i)]] + '</em>'
                  : '')),
        ),
      )
      .join('') +
    '</div>'
  )
}
function decision() {
  save()
  const r = realms[crownIndex(s)]
  dialog(
    r[1],
    r[2],
    crown(crownIndex(s)) +
      '<p>' +
      r[4].split('|')[5] +
      '</p><p>' +
      discovery(s.lastPage) +
      '</p><p>Seu decreto mudará a história do reino.</p>',
    r[5]
      .split('|')
      .map((t, i) => btn(t, 'decree(' + i + ')', i ? '' : 'primary'))
      .join(''),
  )
}
function decree(i) {
  const r = realms[crownIndex(s)]
  choose(s, i)
  save()
  dialog(
    'Decreto • ' + r[0],
    r[5].split('|')[i],
    '<p>' + r[6 + i] + '</p>',
    btn('Continuar', s.n === goal ? 'ending()' : 'camp()', 'primary'),
  )
}
function ending() {
  dialog(
    'Epílogo',
    'As Seis Marés',
    realms
      .map(
        (r, i) =>
          '<p><b>' +
          r[0] +
          '</b> — ' +
          r[6 + s.choices[s.reigns.indexOf(i)]] +
          '</p>',
      )
      .join('') +
      passageEnd() +
      (s.spouse >= 0
        ? '<p>' +
          cast[s.spouse][0] +
          ' espera você com a luz acesa. Desta vez, é só a luz de casa.</p>'
        : ''),
    btn('Voltar ao acampamento', 'camp()', 'primary'),
  )
}
function options() {
  return card(
    '<h2>Som e controles</h2>' +
      btn(soundText(), 'toggleMusic()', 'sound') +
      '<label> Volume <input aria-label="Volume" type="range" min="0" max="1" step="0.05" value="' +
      volume +
      '" oninput="loudness(this.value)"></label><h3>Como jogar</h3><p>WASD ou setas para andar. Segure Espaço para atacar o alvo mais próximo ao alcance. Q usa a técnica, E a especial, R usa a habilidade escolhida em Talentos. F lança o livro equipado durante a batalha, G apara com uma janela de 0,42 s, Shift esquiva, H consome uma erva, Esc pausa. No celular use o controle circular e os botões.</p><p>Auto ou T automatiza a movimentação e os ataques até o fim do posto. Você controla as ervas e pode mover o personagem a qualquer momento. Desvie das áreas vermelhas. Ande sobre as ervas amarelas para coletar. Nos postos de defesa, mantenha os inimigos fora dos círculos. O jogo salva ao terminar cada posto. Sair no meio reinicia o posto.</p>' +
      row(
        btn('Exportar partida', 'backup()', 'primary') +
          btn('Importar', "$('file').click()") +
          btn('Trocar partida', 'saveList()') +
          btn('Tela inicial', 'title()'),
      ),
  )
}
function release() {
  keys = {}
  touch = {}
  queued = {}
  stick = [0, 0]
}
function togglePilot() {
  if (!b || b.end) return
  b.pilot = !b.pilot
  if (!b.pilot) b.march = null
  const el = $('pilot')
  el.setAttribute('aria-pressed', String(b.pilot))
  el.textContent = b.pilot ? 'Auto ✓' : 'Auto'
  note(
    b.pilot
      ? b.march
        ? 'Marcha até o fim da missão. Desligue Auto para interromper.'
        : 'Assistência ativa. A cura com ervas continua manual.'
      : 'Controle manual',
  )
}
function march(limit) {
  if (s.n >= goal || pendingCrown(s)) return
  play(undefined, false, { left: limit, from: s.post, used: 0 })
}
function play(hunt, duo = false, marchState = null) {
  music('tide')
  $('notice').textContent = ''
  if (s.n >= goal && hunt === undefined) return ending()
  b = hunt === undefined ? battle(s) : huntStart(s, hunt, duo)
  prepareFight(s, b)
  save()
  b.sound = effect
  ground = null
  release()
  const c = classes[s.c]
  app.innerHTML =
    '<div class="arena"><div class="hud"><div id="health"></div><div id="status"></div>' +
    '<button id="pilot" aria-pressed="false" onclick="togglePilot()">Auto</button>' +
    btn('Ⅱ Pausa', 'pause()') +
    '</div><div id="squad">' +
    b.party
      .slice(1)
      .map(
        (a, i) =>
          '<div class="unit">' +
          face(a.id) +
          '<div>' +
          cast[a.id][0] +
          '<div class="meter"><i id="ally' +
          i +
          '"></i></div></div></div>',
      )
      .join('') +
    '</div><button id="zoom" onclick="toggleLens()"></button><div id="lensBox"><canvas id="world" width="1080" height="760"></canvas><canvas id="radar" aria-hidden="true" width="216" height="152"></canvas></div><div class="actions"><div id="stick"><i></i></div>' +
    [
      'attack',
      'q',
      'e',
      'art',
      'guard',
      'dash',
      'h',
      ...(s.library.book >= 0 ? ['spell'] : []),
    ]
      .map(
        (k, i) =>
          '<button class="' +
          (i ? '' : 'primary') +
          '" data-key="' +
          k +
          '" id="' +
          k +
          '">' +
          [
            'Atacar • Espaço',
            c[5],
            c[6],
            skillName(s),
            'Aparar',
            'Esquiva',
            'Curar',
            volumes[s.library.book]?.[0],
          ][i] +
          '</button>',
      )
      .join('') +
    '</div></div>'
  cameraMode()
  for (let el of app.querySelectorAll('[data-key]')) {
    const key = el.dataset.key
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId)
      touch[key] = true
      queued[key] = true
      el.classList.add('pressed')
    }
    el.onlostpointercapture =
      el.onpointerup =
      el.onpointercancel =
        () => {
          touch[key] = false
          el.classList.remove('pressed')
        }
  }
  $('world').onpointerdown = (e) => {
    const box = e.target.getBoundingClientRect(),
      v = {
        x: ((e.clientX - box.left) * 1080) / box.width,
        y: ((e.clientY - box.top) * 760) / box.height + 20,
      },
      t =
        e.target.dataset.renderer === 'three'
          ? stage3D.screenTarget(b, v.x, v.y - 20)
          : near(v, b.enemies)
    b.lock =
      t &&
      (e.target.dataset.renderer === 'three' || dist(v, t) < 65) &&
      t !== b.lock
        ? t
        : null
  }
  const pad = $('stick')
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId)
    pad.onpointermove(e)
  }
  pad.onpointermove = (e) => {
    if (!pad.hasPointerCapture(e.pointerId)) return
    const r = pad.getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height / 2,
      d = Math.max(32, Math.hypot(x, y))
    stick = [x / d, y / d]
    pad.firstChild.style.transform =
      'translate(' + (32 * x) / d + 'px,' + (32 * y) / d + 'px)'
  }
  pad.onlostpointercapture = () => {
    stick = [0, 0]
    pad.firstChild.style.transform = ''
  }
  if (marchState) {
    b.march = marchState
    togglePilot()
  }
  render($('world'), s, b)
  hud()
  if (hunt !== undefined) resume()
  else if (missionId(s) % 36 === 35 && s.post === posts - 1) royalIntro()
  else if (!s.n && !s.post) pause(true)
  else resume()
}
function hud() {
  const p = b.p,
    c = classes[p.c]
  b.party.slice(1).forEach((a, i) => {
    const bar = $('ally' + i)
    bar.style.width = limit((100 * a.hp) / a.max, 0, 100) + '%'
    bar.closest('.unit').classList.toggle('down', a.hp <= 0)
  })
  $('health').innerHTML =
    '♥ ' +
    Math.ceil(p.hp) +
    '/' +
    p.max +
    ' · ✤ ' +
    s.herb +
    (b.hunt !== undefined
      ? ' · ' + gameHunts[b.hunt][0]
      : ' · Posto ' + (s.post + 1) + '/' + posts) +
    meter(p.hp / p.max)
  $('status').textContent =
    (b.crossing
      ? planNames[b.plan]
      : b.duo
        ? 'Dupla'
        : b.hunt !== undefined
          ? 'Caçada'
          : tasks[b.type]) +
    ([3, 5].includes(b.type) ? '' : ' ' + b.done + '/3') +
    (b.march ? ' · Marcha ' + (s.post + 1) + '/6' : '') +
    ' · Onda ' +
    b.wave +
    '/' +
    b.maxWaves +
    ' · ' +
    b.enemies.length +
    ' vivos' +
    (b.chain >= 2 ? ' · ×' + b.chain : '')
  if (
    !b.crossing &&
    ![3, 5].includes(b.type) &&
    !b.enemies.length &&
    b.done < 3
  ) {
    $('status').textContent =
      [
        'Ataque o cristal roxo',
        'Entre no SOS',
        'Fique no círculo por 5 s',
        '',
        'Entre no selo ' + (b.done + 1),
      ][b.type] +
      ' · ' +
      b.done +
      '/3'
  }
  for (const [k, labelText, cd] of [
    ['q', 'Q • ' + c[5], p.q],
    ['e', 'E • ' + c[6], p.e],
    ['art', 'R • ' + skillName(s), b.artCd],
    ['guard', 'G • Aparar', b.guardCd],
    ['dash', 'Shift • Esquiva', p.dash],
    ['h', 'H • Curar', p.pot],
    ...(s.library.book >= 0
      ? [['spell', 'F • ' + volumes[s.library.book][0], b.bookCd]]
      : []),
  ]) {
    const el = $(k)
    const compact = innerHeight <= 540 || innerWidth < 640
    const brief = {
      q: 'Técnica',
      e: 'Especial',
      art: skillName(s),
      guard: 'Aparar',
      dash: 'Esquiva',
      h: 'Curar',
      spell: volumes[s.library.book]?.[0],
    }
    el.textContent =
      cd > 0 ? Math.ceil(cd) + ' s' : compact ? brief[k] : labelText
    $('attack').textContent = compact ? 'Atacar' : 'Atacar • Espaço'
    el.style.opacity = cd > 0 ? 0.63 : 1
  }
}
function pause(intro = false) {
  if (!b || b.end || $('pause')) return
  active = false
  release()
  const el = document.createElement('div')
  el.id = 'pause'
  el.className = 'overlay'
  el.innerHTML =
    '<div class="panel">' +
    eye(b.m.title) +
    (s.library.book < 0
      ? ''
      : '<p>F • ' +
        volumes[s.library.book][0] +
        ' — ' +
        volumes[s.library.book][3] +
        '</p>') +
    '<h2>' +
    (intro ? 'Primeira batalha' : 'Pausa') +
    '</h2><p>' +
    tasks[b.type] +
    '. ' +
    [
      'Aproxime-se das pedras roxas e ataque.',
      'Entre nos três círculos marcados SOS.',
      'Passe cinco segundos em cada zona sem inimigos dentro.',
      'Procure os sobreviventes nos cantos do mapa.',
      'Entre nos círculos 1, 2 e 3 nessa ordem.',
      'Na última onda, desvie da técnica do comandante.',
    ][b.type] +
    ' Vença também as ' +
    b.maxWaves +
    ' ondas.</p><p>' +
    (b.maxWaves === 9 ? planTips[b.plan] + '</p><p>' : '') +
    conditions[b.m.r].join(' • ') +
    (b.hunt === undefined
      ? ''
      : [b.hunt, ...(b.duo ? [partner(b.hunt)] : [])]
          .map((r) => '</p><p>' + gameHunts[r].join(' • '))
          .join('')) +
    b.enemies
      .filter((e) => e.role !== undefined)
      .map((e) => '</p><p>' + tacticsBook[e.role].join(' • '))
      .join('') +
    '</p><p>' +
    (b.march
      ? 'Marcha • ' +
        b.march.left +
        ' usos automáticos de erva restantes. Desligue Auto para parar a marcha.'
      : 'Auto ou T ativa a assistência neste posto. A cura com ervas continua manual.') +
    ' Toque num inimigo para focá-lo. G apara o ataque e R usa o talento ativo. Ande com WASD ou o controle circular. Segure Atacar ou Espaço para acertar o inimigo mais próximo. Saia das áreas vermelhas antes que explodam.</p><p><b>Q • ' +
    classes[s.c][5] +
    '</b> — ' +
    classes[s.c][7] +
    ' E ativa a especial. Shift esquiva e H cura.</p>' +
    row(
      btn(intro ? 'Lutar' : 'Retomar', 'resume()', 'primary') +
        btn('Voltar ao acampamento', 'camp()'),
    ) +
    '</div>'
  app.appendChild(el)
}
function resume() {
  if (active) return
  $('pause')?.remove()
  active = true
  last = performance.now()
  requestAnimationFrame(frame)
}
function frame(now) {
  if (!active || !b) return
  const dt = Math.max(0, Math.min(0.08, (now - last) / 1000))
  last = now
  const pressed = (...k) => (k.some((x) => keys[x]) ? 1 : 0)
  const input = {
    x: stick[0] + pressed('d', 'arrowright') - pressed('a', 'arrowleft'),
    y: stick[1] + pressed('s', 'arrowdown') - pressed('w', 'arrowup'),
    attack: keys[' '],
    dash: keys.shift,
    q: keys.q,
    e: keys.e,
    art: keys.r,
    spell: keys.f,
    guard: keys.g,
    h: keys.h,
  }
  for (let k in input) if (touch[k] || queued[k]) input[k] = true
  if (dt > 0) queued = {}
  assist(s, b, input)
  const autoHerb =
    b.march?.left > 0 &&
    !input.h &&
    b.p.hp < b.p.max * 0.35 &&
    b.p.pot <= 0 &&
    s.herb > 0
  if (autoHerb) input.h = true
  const previousDose = b.p.pot
  for (let i = 0; i < Math.ceil(dt / 0.02); i++)
    step(s, b, input, dt / Math.ceil(dt / 0.02))
  if (autoHerb && previousDose <= 0 && b.p.pot > 0) {
    b.march.left--
    b.march.used++
  }
  render($('world'), s, b)
  if (Math.floor(b.elapsed * 10) !== Math.floor((b.elapsed - dt) * 10)) hud()
  if (b.end) {
    active = false
    release()
    if (b.hunt !== undefined) return huntEnd()
    if (b.end === 'won') save()
    if (pendingCrown(s)) return decision()
    const won = b.end === 'won'
    if (b.march && won && s.post > 0) {
      const state = b.march
      play(undefined, false, state)
      if (document.hidden && active) pause()
      return
    }
    dialog(
      b.m.title,
      won
        ? s.post
          ? 'Posto conquistado'
          : 'Missão concluída'
        : 'O grupo recuou',
      (won ? routeSummary() : '') +
        (b.march
          ? '<p>Marcha • ' +
            ((s.post || (won ? posts : 0)) - b.march.from) +
            ' postos conquistados. Ervas usadas automaticamente • ' +
            b.march.used +
            '.</p>'
          : '') +
        '<p>' +
        (won
          ? 'Neste posto você recebeu ' +
            (22 +
              b.m.r * 4 +
              (s.post ? 0 : 85) +
              (owns(s, 11) ? 30 : 0) +
              (hasTitle(s, 3) ? 15 : 0)) +
            ' de ouro e ' +
            (s.post ? 45 : 145) +
            ' de experiência e ' +
            (s.post ? '1 ficha.' : '5 fichas.')
          : 'O posto continua nas mãos do inimigo. Experimente recrutar aliados e melhorar seus talentos.') +
        '</p><p>' +
        (won && b.maxWaves === 9
          ? '<em>' +
            passageLetters[b.m.r][b.plan] +
            '</em> ' +
            (b.plan ? '+32 de ouro.' : '+2 ervas e 1 de prestígio.') +
            '</p><p>'
          : '') +
        (won && !s.post
          ? '<strong>' +
            discovery(s.lastPage) +
            '</strong></p><p>' +
            mission(missionId(s)).story
          : won
            ? directions(currentTask(s)) +
              (hasSiege(s, b.m)
                ? '. Travessia • ' +
                  planNames[s.plan] +
                  '. Para alterar o plano, volte ao acampamento.'
                : '')
            : tips[b.type]) +
        '</p>',
      btn(
        won
          ? s.post
            ? 'Ir ao posto ' + (s.post + 1) + ' de 6'
            : 'Iniciar missão ' + (s.n + 1)
          : 'Tentar de novo',
        'play()',
        'primary',
      ) +
        (won && s.post ? btn('Terminar missão com Auto', 'march(0)') : '') +
        btn('Voltar à cidade', 'streets()') +
        btn('Acampamento', 'camp()'),
    )
    return
  }
  requestAnimationFrame(frame)
}
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && b && !b.end && !e.repeat) {
    active ? pause() : resume()
    return
  }
  if (!active) return
  const k = e.key.toLowerCase()
  if (k === 't' && !e.repeat) togglePilot()
  if (!e.repeat && k === 'f') queued.spell = true
  keys[k] = true
  if (k.startsWith('arrow') || k === ' ') e.preventDefault()
})
window.addEventListener('keyup', (e) => (keys[e.key.toLowerCase()] = false))
window.addEventListener('blur', () => {
  if (active) pause()
})
try {
  if (localStorage.getItem(slot)) s = parse(localStorage.getItem(slot))
} catch {
  note('Não foi possível carregar a partida.')
}
title()
function memory(i, j) {
  if (s.stories[i] !== 3 || s.memories[i] || s.bond[i] < 25) return
  s.memories[i] = j
  if (j === 1) s.gold += 250
  else s.herb += 20
  save()
  talk(i)
}
function atHome(i) {
  music('hearth')
  if (!s.house || s.spouse < 0) return
  const a = cast[s.spouse]
  s.evenings++
  s.feast = 6
  s.time += 30
  save()
  dialog(
    'Casa das Hortênsias • ' + a[0],
    domestic[i][0],
    face(s.spouse, 'big') +
      '<p>' +
      domestic[i][1] +
      '</p><p><em>' +
      a[8] +
      '</em></p><small>Vida máxima reforçada pelos próximos seis postos.</small><hr>',
    btn('Voltar para casa', 'camp(4)', 'primary'),
  )
}
function crown(i) {
  return (
    '<i class="pic royal" style="background-position:' +
    (i % 3) * 50 +
    '% ' +
    Math.floor(i / 3) * 100 +
    '%"></i>'
  )
}
function royalIntro() {
  const i = b.m.r
  const el = document.createElement('div')
  el.id = 'pause'
  el.className = 'overlay'
  el.innerHTML =
    '<div class="panel">' +
    eye(b.m.land[1]) +
    crown(i) +
    '<h2>' +
    b.m.land[2] +
    '</h2><p>“' +
    vows[i] +
    '”</p><p><b>' +
    conditions[i][0] +
    '</b> • ' +
    conditions[i][1] +
    '</p>' +
    row(
      btn('Enfrentar', 'resume()', 'primary') +
        btn('Voltar à cidade', 'streets()') +
        btn('Acampamento', 'camp()'),
    ) +
    '</div>'
  app.appendChild(el)
}

const planTips = [
  'Guie o carro até os três abrigos em ordem. Siga a linha dourada e espere pelo carro dentro de cada círculo. Inimigos próximos atrasam a caravana. Cada parada cura o grupo. Vitória • duas ervas e um de prestígio.',
  'Ataque os três faróis de cristal. Cada explosão paralisa e fere os inimigos próximos. A guilda paga mais 32 moedas pela missão.',
]
function planPanel(m) {
  const [a, b] = s.paths[m.r]
  return card(
    eye(
      (hasSiege(s, m) ? 'Neste posto' : 'Plano para as próximas travessias') +
        ' • ' +
        m.land[0],
    ) +
      '<h3>' +
      m.area +
      '</h3><p>' +
      passageHooks[m.r][m.ch] +
      '</p>' +
      row(
        planNames
          .map((t, i) =>
            btn(t, 's.plan=' + i + ';camp()', s.plan === i ? 'on' : ''),
          )
          .join(''),
      ) +
      '<p>' +
      planTips[s.plan] +
      '</p><small>Caravanas • ' +
      a +
      ' · Sabotagens • ' +
      b +
      '</small>',
  )
}
function passageEnd() {
  const results = s.paths
    .map(([a, b], i) =>
      a + b === 0
        ? ''
        : '<p><b>' +
          realms[i][0] +
          '</b> · ' +
          passageLetters[i][a >= b ? 0 : 1] +
          '</p>',
    )
    .join('')
  return results ? '<h3>Cartas da estrada</h3>' + results : ''
}

let closeView = true
try {
  closeView = localStorage.getItem('mares-camera') !== 'wide'
} catch {}
function toggleLens() {
  closeView = !closeView
  try {
    localStorage.setItem('mares-camera', closeView ? 'close' : 'wide')
  } catch {}
  cameraMode()
}
function cameraMode() {
  const box = $('lensBox')
  if (!box) return
  if (innerWidth <= 640 && innerHeight >= 650 && innerHeight > innerWidth)
    $('squad').append($('zoom'))
  else box.before($('zoom'))
  box.classList.toggle('close', closeView)
  $('zoom').textContent = closeView ? 'Ver tudo' : 'Aproximar'
  $('zoom').setAttribute('aria-pressed', String(closeView))
  if (b) followLens(b)
}
window.addEventListener('resize', cameraMode)
function followLens(b) {
  const canvas = $('world')
  if (!canvas) return
  if (
    !closeView ||
    innerWidth > 640 ||
    innerHeight < 650 ||
    innerWidth > innerHeight
  ) {
    if (canvas.style.transform) canvas.style.transform = ''
    return
  }
  const w = canvas.clientWidth,
    screen = $('lensBox').clientWidth
  const left = limit(
    (w *
      (canvas.dataset.renderer === 'three'
        ? stage3D.project(b.p.x, b.p.y).x
        : b.p.x)) /
      1080 -
      screen / 2,
    0,
    Math.max(0, w - screen),
  )
  canvas.style.transform = 'translateX(' + -Math.round(left) + 'px)'
  const map = $('radar').getContext('2d')
  map.fillStyle = '#071624ee'
  map.fillRect(0, 0, 216, 152)
  map.strokeStyle = '#fff5c18c'
  map.lineWidth = 2
  if (canvas.dataset.renderer === 'three') {
    const a = stage3D.pick((1080 * left) / w, 0),
      z = stage3D.pick((1080 * (left + screen)) / w, 760)
    map.strokeRect(a.x / 5, a.y / 5, (z.x - a.x) / 5, (z.y - a.y) / 5)
  } else map.strokeRect((216 * left) / w, 1, (216 * screen) / w, 150)
  function marker(a, size, color) {
    map.fillStyle = color
    map.fillRect(a.x / 5 - size / 2, a.y / 5 - size / 2, size, size)
  }
  if (![3, 5].includes(b.type))
    for (let a of b.nodes) if (!a.open) marker(a, 10, '#ffd97a')
  for (let e of b.enemies)
    marker(e, e.boss ? 13 : 8, e === b.lock ? '#ff7bdf' : '#ff655c')
  for (let a of b.party) if (a.hp > 0) marker(a, 7, '#67ddd9')
  marker(b.p, 11, '#ffffff')
}

function replaceGame(action) {
  let used = !!s
  try {
    used = used || !!localStorage.getItem(slot)
  } catch {}
  return (
    !used ||
    confirm(
      'Substituir a partida do espaço ' +
        (slots.indexOf(slot) + 1) +
        ' para ' +
        action +
        '?',
    )
  )
}
function saveList() {
  let body = ''
  try {
    body = slots
      .map((id, i) => {
        const raw = localStorage.getItem(id)
        let state,
          corrupt = false
        try {
          if (raw) state = parse(raw)
        } catch {
          corrupt = true
        }
        const label = state
          ? row(
              pic(state.c) +
                '<div><b>' +
                state.name +
                '</b><br>' +
                classes[state.c][0] +
                ' • Nv. ' +
                state.level +
                '</div>',
            ) +
            '<p>' +
            realms[state.where][0] +
            ' · ' +
            state.n +
            ' de 216 missões · ' +
            Math.floor(state.time / 60) +
            ' min · ' +
            state.fortune.tokens +
            ' fichas</p>'
          : corrupt
            ? '<p>Não foi possível ler a partida. O original continua salvo.</p>'
            : '<p>Espaço livre</p>'
        return card(
          eye('Espaço ' + (i + 1) + (id === slot ? ' • atual' : '')) +
            label +
            row(
              btn(
                state ? 'Carregar' : 'Selecionar',
                'selectGame(' + i + ')',
                'primary',
              ) +
                (s && id !== slot
                  ? btn('Copiar atual aqui', 'copyGame(' + i + ')')
                  : ''),
            ),
        )
      })
      .join('')
  } catch {
    return note('Sem acesso ao armazenamento. Use Exportar partida.')
  }
  page(
    '<header><h2>Partidas</h2>' +
      btn('Voltar', 'title()') +
      '</header><p>Escolha um espaço livre para criar outro herói. O jogo lembra o último espaço acessado neste navegador. Exporte uma cópia antes de trocar de aparelho ou de arquivo.</p><div class="stack">' +
      body +
      '</div>',
  )
}
function selectGame(i) {
  const key = slots[i]
  if (!key) return
  let next
  try {
    const raw = localStorage.getItem(key)
    if (raw)
      try {
        next = parse(raw)
      } catch {
        note(
          'Partida ilegível. Importe uma cópia válida ou escolha outro espaço.',
        )
      }
    localStorage.setItem('mares-selected', key)
  } catch {
    return note('Não foi possível trocar de espaço.')
  }
  slot = key
  s = next
  if (s) camp()
  else title()
}
function copyGame(i) {
  if (!s || !slots[i] || slots[i] === slot) return
  try {
    if (
      localStorage.getItem(slots[i]) &&
      !confirm(
        'Substituir a partida do espaço ' +
          (i + 1) +
          ' por uma cópia da atual?',
      )
    )
      return
    localStorage.setItem(slots[i], JSON.stringify(s))
    saveList()
    note('Cópia guardada no espaço ' + (i + 1) + '.')
  } catch {
    note('Falha ao copiar. Exporte a partida.')
  }
}

function directions(type) {
  return [
    'Chegue perto de cada cristal roxo e segure Atacar ou Espaço até quebrá-lo.',
    'Entre nos três círculos SOS para resgatar os prisioneiros.',
    'Fique cinco segundos em cada círculo. Afaste os inimigos para a contagem andar.',
    'Elimine as patrulhas. Toque em um inimigo para marcar o alvo.',
    'Entre nos círculos dourados na ordem 1 → 2 → 3.',
    'Vença a guarda e o chefe da última onda. Saia das marcas vermelhas.',
  ][type]
}
function readyParty() {
  for (let id of [0, 1])
    if (!s.team.includes(id) && s.team.length < 3) recruit(s, id)
  save()
  play()
}
function routeSummary() {
  const n = s.post || 6
  return (
    '<div class="routeTrack">' +
    stages
      .map(
        (t, i) =>
          '<span class="' +
          (i < n ? 'cleared' : i === n ? 'next' : '') +
          '">' +
          (i < n ? '✓' : i + 1) +
          '</span>',
      )
      .join('') +
    '</div><p><b>' +
    n +
    ' de 6 postos concluídos.</b> ' +
    (s.post
      ? 'Próximo • ' + stages[s.post] + ' · ' + tasks[currentTask(s)]
      : s.n === 1
        ? 'Íris já pode entrar no seu grupo. Abra Grupo no acampamento.'
        : 'Missão seguinte • ' + mission(missionId(s)).title) +
    '</p>'
  )
}
function nextStep(tab) {
  if (s.n >= goal) return ''
  const m = mission(missionId(s)),
    type = currentTask(s)
  const recruitFirst = !s.post && !s.n && s.team.length < 2
  const heading = recruitFirst
    ? 'Reúna Lia e Bento'
    : stages[s.post] + ' · ' + tasks[type]
  const how = recruitFirst
    ? 'Use o atalho abaixo para entrar na batalha com Lia e Bento. Destrua os três cristais roxos.'
    : directions(type) +
      ' Vença as ondas para liberar ' +
      (s.post === 5 ? 'a próxima missão.' : 'o posto seguinte.')
  return (
    '<section class="compass">' +
    eye(
      m.land[0] +
        ' · Missão ' +
        (s.n + 1) +
        ' · ' +
        s.post +
        '/6 postos concluídos · ' +
        (s.post === 5 ? 'Falta 1' : 'Faltam ' + (6 - s.post)),
    ) +
    '<h3>' +
    heading +
    '</h3><p>' +
    how +
    '</p>' +
    row(
      btn('Entrar na cidade', 'streets()', 'primary') +
        (recruitFirst
          ? btn('Recrutar os dois e partir', 'readyParty()', 'primary')
          : '') +
        btn(
          'Partir para o posto ' + (s.post + 1),
          'play()',
          recruitFirst ? '' : 'primary',
        ) +
        (recruitFirst ? '' : btn('Terminar missão com Auto', 'march(0)')),
    ) +
    '</section>'
  )
}
