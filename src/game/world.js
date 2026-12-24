// Atlas e persistência das seis frentes de campanha.
function validateWorld(a) {
  validateFortune(a)
  validateLibrary(a)
  if (
    !Array.isArray(a.trails) ||
    a.trails.length !== cast.length ||
    !a.trails.every((v) => Number.isInteger(v) && v >= 0 && v <= 3) ||
    !Number.isInteger(a.trace) ||
    a.trace < -1 ||
    a.trace >= cast.length
  )
    throw Error('Pista inválida')
  if (
    ![0, 1].includes(a.plan) ||
    !Array.isArray(a.paths) ||
    a.paths.length !== 6 ||
    !a.paths.every(
      (v) =>
        Array.isArray(v) &&
        v.length === 2 &&
        v.every((n) => Number.isInteger(n) && n >= 0 && n <= 54),
    )
  )
    throw Error('Cerco inválido')
  const valid = (v, max) => Number.isInteger(v) && v >= 0 && v <= max
  const list = (v, max) => Array.isArray(v) && v.every((i) => valid(i, max))
  const unique = (v) => new Set(v).size === v.length
  if (
    !list(a.amulets, 5) ||
    !unique(a.amulets) ||
    !(a.charm === -1 || a.amulets.includes(a.charm)) ||
    !list(a.rumors, 8) ||
    a.rumors.length !== 6 ||
    !list(a.edicts, 2) ||
    a.edicts.length !== 6 ||
    !valid(a.days, 10000) ||
    !valid(a.caravan, 5) ||
    !valid(a.cargo + 1, 6) ||
    !list(a.shipped, 5) ||
    !Array.isArray(a.feed) ||
    !a.feed.every((f) => Array.isArray(f) && valid(f[0], 5) && valid(f[1], 2))
  )
    throw Error('Eventos inválidos')
  if (
    !list(a.tracks, 216) ||
    a.tracks.length !== 6 ||
    !valid(a.where, 5) ||
    !list(a.reigns, 5) ||
    !unique(a.reigns) ||
    !a.reigns.every((r) => a.tracks[r] === 216) ||
    a.tracks.filter((p) => p === 216).length - a.reigns.length > 1 ||
    a.n !== a.tracks.reduce((t, p) => t + Math.floor(p / 6), 0) ||
    a.tracks[a.where] % 6 !== a.post ||
    (a.tracks[5] > 0 && !a.tracks.slice(0, 5).every((p) => p === 216)) ||
    !valid(a.stance, 2) ||
    !valid(a.style, 1) ||
    !list(a.fame, 999999) ||
    a.fame.length !== 6 ||
    !list(a.rescued, 17) ||
    !unique(a.rescued) ||
    !list(a.relics, 17) ||
    !unique(a.relics) ||
    ![a.orders, a.alerts].every(
      (v) =>
        Array.isArray(v) &&
        v.every(
          (o) =>
            Array.isArray(o) && valid(o[0], cast.length - 1) && valid(o[1], 2),
        ),
    ) ||
    !a.orders.every((o) => valid(o[2], 3) && o[2] > 0) ||
    !Number.isInteger(a.lastPage) ||
    a.lastPage < -1 ||
    a.lastPage >= 216
  )
    throw Error('Mundo inválido')
}
function face(i, cl = '') {
  if (i >= 18)
    return (
      '<i class="pic wanderer ' +
      cl +
      '" style="background-position:' +
      (i % 3) * 50 +
      '% ' +
      (i >= 21 ? 100 : 0) +
      '%"></i>'
    )
  return pic(cast[i][1], cl + (i >= 9 ? ' ally' : ''))
}
function atlas() {
  return (
    '<div class="mapcard"><div class="ocean"></div>' +
    realms
      .map(
        (r, i) =>
          '<button class="port ' +
          (s.where === i ? 'on' : '') +
          '" style="left:' +
          [17, 50, 83][i % 3] +
          '%;top:' +
          (i < 3 ? 31 : 79) +
          '%" onclick="port(' +
          i +
          ')" ' +
          (canTravel(s, i) ? '' : 'disabled') +
          '>' +
          r[0] +
          '<small>' +
          (s.reigns.includes(i)
            ? 'Concluído'
            : canTravel(s, i)
              ? progressIn(s, i) + ' / 36'
              : '5 decretos') +
          '</small></button>',
      )
      .join('') +
    '</div><div id="port">' +
    portInfo(s.where) +
    '</div>'
  )
}
function port(i) {
  $('port').innerHTML = portInfo(i)
}
function portInfo(i) {
  let r = realms[i],
    p = progressIn(s, i),
    m = mission(i * 36 + Math.min(p, 35))
  return card(
    eye(r[1] + ' • ' + conditions[i][0]) +
      '<h3>' +
      r[0] +
      '</h3><p>' +
      conditions[i][1] +
      ' ' +
      (p < 36
        ? m.title + ' · Posto ' + ((s.tracks[i] % 6) + 1)
        : 'O conselho reconheceu seu decreto.') +
      '</p>' +
      row(
        btn('Visitar cidade', 'streets(' + i + ')') +
          btn('Explorar a região', 'explore(' + i + ')', 'primary') +
          btn('Caçar ' + gameHunts[i][0], 'huntIntro(' + i + ')') +
          btn(
            'Continuar campanha aqui',
            'travel(s,' + i + ');camp()',
            '',
            p >= 36,
          ),
      ) +
      '<hr><small>Prestígio • ' +
      s.fame[i] +
      ' · ' +
      (s.shipped.includes(i) ? regionGift[i] : 'Entrega disponível') +
      '<br>Você pode trocar de reino sem perder o posto atual. Aurora abre depois dos cinco primeiros decretos. Relíquias nesta região • ' +
      s.relics.filter((v) => Math.floor(v / 3) === i).length +
      '/3</small>',
  )
}
const chores = ['Buscar ervas', 'Fazer escolta', 'Treinar juntos']
const gains = ['6 ervas', '95 de ouro', '2 de vínculo']
function ordersPanel() {
  return (
    '<h2>Ordens da companhia</h2><p>O grupo em campo segue a formação escolhida. Quem fica no acampamento pode trabalhar por três postos. As tarefas continuam quando você troca de reino.</p>' +
    card(
      eye('Em combate') +
        row(
          ['Ataque livre', 'Proteger você', 'Concentrar no alvo']
            .map((x, i) =>
              btn(x, 's.stance=' + i + ';camp(8)', s.stance === i ? 'on' : ''),
            )
            .join(''),
        ) +
        '<p>' +
        [
          'Aliados buscam o inimigo mais próximo.',
          'Os aliados retornam ao seu lado e tentam proteger a retaguarda.',
          'Todos perseguem o adversário marcado. Toque nele durante a batalha.',
        ][s.stance] +
        '</p>',
    ) +
    '<hr>' +
    card(
      eye('Pilotar até o fim da missão') +
        '<p>O grupo assume os postos restantes da missão atual com o plano escolhido na Jornada. Para na derrota, na conclusão ou quando você desliga Auto. Você decide nos palácios. O jogo pausa se a janela perder o foco.</p>' +
        '<p>O grupo só usa ervas se você escolher a segunda opção. Nesse caso usa até três no total, quando sua vida cai abaixo de 35%.</p>' +
        row(
          btn('Marchar sem cura automática', 'march(0)', '', s.n >= goal) +
            btn('Marchar com até 3 ervas', 'march(3)', 'primary', s.n >= goal),
        ),
    ) +
    '<hr>' +
    card(
      eye('Especialistas inimigos') +
        tacticsBook
          .map(([title, tip]) => '<p><b>' + title + '</b> · ' + tip + '</p>')
          .join(''),
    ) +
    '<hr><div class="grid roster">' +
    s.met
      .filter((i) => !s.team.includes(i))
      .map((i) => {
        let job = s.orders.find((j) => j[0] === i)
        return card(
          row(face(i) + cast[i][0]) +
            '<hr>' +
            (job
              ? chores[job[1]] + ' • ' + job[2] + ' postos restantes.'
              : '<div class="stack">' +
                chores
                  .map((t, k) =>
                    btn(
                      t + ' · ' + gains[k],
                      'dispatch(s,' + i + ',' + k + ');camp(8)',
                    ),
                  )
                  .join('') +
                '</div>'),
        )
      })
      .join('') +
    '</div>' +
    (s.met.length === s.team.length
      ? '<p>Recrute mais aliados ou deixe um companheiro no acampamento.</p>'
      : '') +
    '<hr>' +
    s.alerts
      .map(
        ([i, k]) =>
          '<p>' +
          cast[i][0] +
          ' concluiu a tarefa e trouxe ' +
          gains[k] +
          '.</p>',
      )
      .join('')
  )
}
const fieldNames = [
  'O vau das nove pontes',
  'Enseada dos remos',
  'Poço vermelho',
  'Lago do urso',
  'Várzea violeta',
  'Trilha da lanterna',
]
const relicNames = [
  'Cálice de bétula',
  'Sino de argila',
  'Folha de ouro',
  'Dente de vidro',
  'Rede de prata',
  'Medalhão de sal',
  'Garra de bronze',
  'Areia celeste',
  'Pedra solar',
  'Agulha de gelo',
  'Flauta de osso',
  'Ramo branco',
  'Moeda de seda',
  'Lacre de cera',
  'Selo do coro',
  'Prisma âmbar',
  'Vela do rei',
  'Chave das marés',
]
let field = null
function explore(r) {
  if (!canTravel(s, r)) return
  music('hike')
  b = null
  release()
  active = false
  const w = 1900,
    h = 1240,
    rand = rng(3871 + r * 417)
  const places = [
    { x: 585, y: 279, type: 'vendor', id: 0 },
    { x: 1210, y: 680, type: 'vendor', id: 1 },
    { x: 1620, y: 470, type: 'hunt' },
    { x: 645, y: 1015, type: 'ruin' },
    { x: 310, y: 515, type: 'mail' },
    { x: 310, y: 290, type: 'chest', id: r * 3 },
    { x: 1470, y: 980, type: 'chest', id: r * 3 + 1 },
    { x: 1700, y: 200, type: 'chest', id: r * 3 + 2 },
    { x: 550, y: 652, type: 'gate' },
    { x: 320, y: 1020, type: 'well' },
    { x: 1270, y: 350, type: 'lodge' },
  ]
  addTrail(r, places)
  origins.forEach((u, j) => {
    if (u === r)
      places.push({
        x: j < 5 ? 735 : 1460,
        y: j < 5 ? 435 : 680,
        type: 'npc',
        id: j + 9,
      })
  })
  if (s.caravan === r) places.push({ x: 690, y: 826, type: 'caravan' })
  const f = (field = {
    trail: [{ x: 430, y: 645, dir: 1 }],
    r,
    w,
    h,
    x: 430,
    y: 645,
    dx: 0,
    dy: 0,
    dir: 1,
    time: 0,
    walk: -1,
    places,
    woods: [],
    folk: [],
    ground: document.createElement('canvas'),
  })
  for (let i = 0; i < 165; i++) {
    let a = { x: rand() * w, y: rand() * h, size: 0.6 + rand() * 0.68 }
    if (
      Math.abs(a.x - river(f, a.y)) > 100 &&
      Math.abs(a.y - 640) > 84 &&
      places.every((p) => dist(a, p) > 106)
    )
      f.woods.push(a)
  }
  for (let i = 0; i < 12; i++)
    f.folk.push({ x: rand() * w, y: rand() * h, phase: rand() * 6, c: i % 9 })
  fieldBase(f, rand)
  page(
    '<header><div>' +
      eye(realms[r][0] + ' • Exploração') +
      '<h3>' +
      fieldNames[r] +
      (places.some((a) => a.type === 'trace')
        ? ' • ' + cast[s.trace][0] + ' • siga o ponto rosa'
        : '') +
      '</h3></div>' +
      btn('Cidade', 'streets(' + r + ')') +
      btn('Sair do campo', 'leaveField()') +
      '</header><div class="view"><canvas width="960" height="560" id="field"></canvas></div><div class="hudfield">' +
      btn('Interagir', 'interact()', 'primary') +
      '<span id="clue"></span></div><p>Toque para caminhar ou use WASD. Aproxime-se dos marcadores e use Interagir ou F. A ponte de madeira atravessa o rio.</p>',
  )
  const canvas = $('field')
  canvas.onpointerdown = (e) => {
    const box = canvas.getBoundingClientRect()
    const u = ((e.clientX - box.left) * 960) / box.width,
      v = ((e.clientY - box.top) * 560) / box.height
    if (u >= 797 && v <= 115) {
      const point = { x: (u - 803) / 0.077, y: (v - 17) / 0.076 }
      const closest = f.places
        .slice()
        .sort((a, b) => dist(point, a) - dist(point, b))[0]
      f.target =
        dist(closest, point) < 130 ? { x: closest.x, y: closest.y } : point
      return
    }
    if (canvas.dataset.renderer === 'three') {
      const pt = stage3D.pick(u, v)
      const hit = f.places.find((a) => Math.hypot(a.x - pt.x, a.y - pt.y) < 95)
      f.target = hit
        ? { x: hit.x, y: hit.y }
        : { x: limit(pt.x, 20, 1880), y: limit(pt.y, 65, 1225) }
      return
    }
    f.target = {
      x: f.left + ((e.clientX - box.left) * 960) / box.width,
      y: f.top + ((e.clientY - box.top) * 560) / box.height,
    }
  }
  f.last = performance.now()
  drawField(f)
  requestAnimationFrame((t) => fieldLoop(f, t))
}
function leaveField() {
  field = null
  release()
  camp(7)
}
function river(f, y) {
  return 960 + Math.sin(y / 180 + f.r) * 65
}
function fieldBase(f, rand) {
  f.ground.width = f.w
  f.ground.height = f.h
  g = f.ground.getContext('2d')
  const p = palettes[f.r]
  rect(0, 0, f.w, f.h, p[0])
  for (let i = 0; i < 9000; i++) {
    let x = rand() * f.w,
      y = rand() * f.h
    rect(x, y, 6 + rand() * 32, 2 + rand() * 8, p[1 + (i % 2)])
    if (i % 7 === 0) rect(x, y, 4, 4, '#ffda91')
  }
  for (let v of f.places)
    for (let i = 0; i < 1200; i++) {
      let k = rand()
      rect(
        530 + (v.x - 530) * k + rand() * 52 - 26,
        645 + (v.y - 645) * k + rand() * 49 - 22,
        13,
        8,
        p[3],
      )
    }
  for (let y = 0; y < f.h; y += 4) {
    let x = river(f, y)
    rect(x - 85, y, 170, 5, p[3])
    rect(x - 75, y, 150, 5, '#368490')
    rect(x - 61, y, 122, 5, '#235976')
  }
  for (let i = 0; i < 4; i++) cottage(410 + i * 111, 174 + (i % 2) * 22, p)
  cottage(1270, 325, p)
  for (let a of f.woods.sort((a, b) => a.y - b.y)) tree(a.x, a.y, p, a.size)
}
function cottage(x, y, p) {
  rect(x - 43, y - 70, 86, 70, '#d5ab72')
  rect(x - 36, y - 69, 72, 69, '#a26c4b')
  rect(x - 14, y - 40, 28, 40, '#382f36')
  for (let i = 0; i < 10; i++)
    rect(x - 56 + i * 5, y - 65 - i * 6, 112 - i * 10, 7, i % 2 ? p[4] : p[5])
  for (let v of [-28, 20]) rect(x + v, y - 39, 10, 17, '#ffdd80')
}
function drawField(f) {
  const c = $('field'),
    p = palettes[f.r],
    t = f.time
  f.left = limit(f.x - 480, 0, f.w - 960)
  f.top = limit(f.y - 280, 0, f.h - 560)
  if (!stage3D.outside(c, f)) {
    g = c.getContext('2d')
    g.save()
    g.translate(-Math.round(f.left), -Math.round(f.top))
    g.drawImage(f.ground, 0, 0)
    for (let j = 0; j < 180; j++) {
      let y = (j * 157 + t * 37) % f.h,
        x = river(f, y) + Math.cos(j * 324) * 56
      rect(x - 9, y, 10 + 6 * Math.sin(t + j), 2, '#b9effb88')
    }
    for (let x = 790; x < 1130; x += 18) {
      rect(x, 578, 17, 124, '#885337')
      rect(x, 584, 15, 110, '#c08d55')
    }
    fieldWeather(f)
    for (let a of f.folk) {
      let x = a.x + Math.sin(t * 0.42 + a.phase) * 83,
        y = a.y + Math.cos(t * 0.62 + a.phase) * 26
      if (Math.abs(x - river(f, y)) < 85) continue
      if (a.c % 2 === 0)
        person(
          {
            x,
            y,
            id: -1,
            walk: t,
            c: a.c,
            hp: 1,
            max: 1,
            dir: Math.sign(Math.cos(t * 0.42 + a.phase)),
            civil: true,
          },
          t,
        )
      else {
        oval(x, y, 14, 5, '#12132466')
        rect(x - 10, y - 11, 20, 11, '#edcf99')
        rect(x + 5, y - 22, 5, 17, '#fff3dc')
      }
    }
    for (const a of f.places) {
      let x = a.x,
        y = a.y,
        tag = ''
      if (a.type === 'vendor') {
        stall(a, t)
        tag = vendors[f.r][a.id]
      }
      if (a.type === 'hunt') {
        beastSprite(
          {
            x,
            y,
            dir: -1,
            species: f.r,
            hp: 1,
            max: 1,
            boss: true,
            civil: true,
          },
          t,
        )
        tag = gameHunts[f.r][0]
      }
      if (a.type === 'ruin') {
        pillar(x, y, p)
        oval(x, y - 103, 9, 12 + Math.sin(t * 4) * 3, '#c9a6ff')
        tag = 'Ruínas'
      }
      if (a.type === 'caravan') {
        wagon(x, y, t)
        tag = 'Caravana'
      }
      if (a.type === 'mail') {
        person(
          { ...a, c: 7, id: 0, walk: -1, hp: 1, max: 1, dir: 1, civil: true },
          t,
        )
        tag = 'Mensageiro'
      }
      if (a.type === 'npc' && s.team.includes(a.id)) continue
      if (a.type === 'npc') {
        person(
          {
            ...a,
            c: cast[a.id][1],
            walk: -1,
            hp: 1,
            max: 1,
            dir: -1,
            civil: true,
          },
          t,
        )
        tag = cast[a.id][0] + (s.met.includes(a.id) ? ' ✓' : ' +')
      }
      if (a.type === 'trace') {
        tag = 'Pista • ' + cast[a.id][0]
        for (let j = 0; j < 9; j++) {
          let ang = j * 0.698 + t
          oval(x + Math.sin(ang) * 25, y + Math.cos(ang) * 8, 3, 3, '#ff9bcb')
        }
        label('✦', x, y - 12 + Math.sin(t * 3) * 6, '#ff9bcb', 34)
      }
      if (a.type === 'chest') {
        rect(x - 19, y - 28, 38, 28, '#5f351f')
        rect(x - 19, y - 17, 38, 5, '#ffca61')
        rect(x - 5, y - 19, 10, 10, '#fff3bc')
        tag = s.relics.includes(a.id) ? 'Vazio' : 'Relíquia'
      }
      if (a.type === 'well') {
        oval(x, y, 44, 24, '#626880')
        oval(x, y, 34, 17, '#58b5c8')
        tag = 'Fonte'
      }
      if (a.type === 'gate') {
        pillar(x, y, p)
        tag = 'Missões'
      }
      if (a.type === 'lodge') tag = 'Pousada'
      label(
        tag,
        x,
        y -
          (a.type === 'hunt'
            ? 122
            : a.type === 'vendor'
              ? 92
              : a.type === 'ruin'
                ? 130
                : a.type === 'gate'
                  ? 115
                  : a.type === 'mail' || a.type === 'npc'
                    ? 75
                    : 49) +
          Math.sin(t * 3) * 4,
        '#fff5bd',
        16,
      )
    }
    fieldParty(f, t)
    g.restore()
  }
  g = c.getContext('2d')
  rect(797, 10, 154, 105, '#091923d9')
  for (let a of f.places)
    rect(
      800 + a.x * 0.077,
      14 + a.y * 0.076,
      6,
      6,
      a.type === 'trace'
        ? '#ff79bb'
        : a.type === 'hunt'
          ? '#ff4433'
          : a.type === 'vendor'
            ? '#6baaff'
            : a.type === 'ruin'
              ? '#d986ff'
              : a.type === 'npc'
                ? '#a0ffda'
                : a.type === 'chest'
                  ? '#ffba53'
                  : '#ccd5f5',
    )
  rect(799 + f.x * 0.077, 13 + f.y * 0.076, 8, 8, '#fff')
  const closest = f.places
    .filter(
      (a) => dist(f, a) < 90 && !(a.type === 'npc' && s.team.includes(a.id)),
    )
    .sort((a, b) => dist(f, a) - dist(f, b))[0]
  f.focus = closest
  $('clue').textContent = closest
    ? {
        trace: 'Examinar a pista',
        vendor: 'Negociar',
        hunt: 'Caçada',
        ruin: 'Sala dos espelhos',
        mail: 'Mensageiro',
        caravan: 'Negociar com a caravana',
        npc: cast[closest.id]?.[0],
        chest: 'Abrir baú',
        gate: 'Ir à campanha',
        well: 'Colher ervas',
        lodge: 'Descansar',
      }[closest.type]
    : 'Minimapa · Azul • lojas · Vermelho • fera · Verde • aliados · Roxo • ruínas · Ouro • baús'
}
function fieldLoop(f, t) {
  if (field !== f || !$('field')) return
  const dt = Math.min(0.08, (t - f.last) / 1000)
  f.last = t
  f.time += dt
  s.time += dt
  if (Math.floor(s.time / 90) !== Math.floor((s.time - dt) / 90))
    for (let r = 0; r < 6; r++) tickNature(s, r)
  let x =
      Number(!!(keys.d || keys.arrowright)) -
      Number(!!(keys.a || keys.arrowleft)),
    y =
      Number(!!(keys.s || keys.arrowdown)) - Number(!!(keys.w || keys.arrowup))
  if (x || y) f.target = null
  if (f.target) {
    let a = f.target
    if (dist(a, f) < 9) f.target = null
    else {
      if (!a.path) {
        const side = f.x < river(f, f.y) ? -1 : 1
        a.path =
          (a.x - river(f, a.y)) * side < 0
            ? [
                { x: 960 + side * 170, y: 640 },
                { x: 960 - side * 170, y: 640 },
              ]
            : []
      }
      if (a.path.length && dist(f, a.path[0]) < 10) a.path.shift()
      if (a.path.length) a = a.path[0]
      x = a.x - f.x
      y = a.y - f.y
    }
  }
  if (x || y) {
    let d = (240 * dt) / Math.hypot(x, y),
      nx = limit(f.x + x * d, 20, f.w - 20),
      ny = limit(f.y + y * d, 65, f.h - 15)
    if (Math.abs(nx - river(f, ny)) > 74 || Math.abs(ny - 640) < 54) {
      f.x = nx
      f.y = ny
    }
    if (x) f.dir = Math.sign(x)
    f.walk = f.time
  }
  if (dist(f, f.trail[0]) >= 6) {
    f.trail.unshift({ x: f.x, y: f.y, dir: f.dir })
    if (f.trail.length > 44) f.trail.pop()
  }
  drawField(f)
  requestAnimationFrame((n) => fieldLoop(f, n))
}
function interact() {
  const f = field,
    a = f?.focus
  if (!a) return note('Aproxime-se de um marcador.')
  if (a.type === 'trace') return traceScene(a.id)
  if (a.type === 'hunt') return huntIntro(f.r)
  if (a.type === 'vendor') return openShop(f.r, a.id)
  if (a.type === 'ruin') return ruin(f.r)
  if (a.type === 'caravan') return barter(f.r)
  if (a.type === 'mail') return messenger(f.r)
  if (a.type === 'npc') {
    if (!s.met.includes(a.id)) {
      s.rescued.push(a.id)
      recruit(s, a.id)
      story(s, a.id)
      save()
    }
    field = null
    talk(a.id)
    return
  }
  if (a.type === 'gate') {
    field = null
    if (travel(s, f.r)) camp()
    else camp(7)
    return
  }
  if (a.type === 'well' || a.type === 'lodge') {
    if (f.visited?.includes(a.type)) return note('Volte em outra visita.')
    f.visited ??= []
    f.visited.push(a.type)
    if (a.type === 'well') {
      if (s.ecology[f.r][2] < 5)
        return note('Poucas plantas. Dê tempo para a fonte se recuperar.')
      s.herb += 3
      s.ecology[f.r][2] -= 4
      note('+3 ervas')
    } else if (s.gold >= 12) {
      s.gold -= 12
      s.feast = Math.max(3, s.feast)
      note('Descanso • +18% de vida por três postos')
    } else note('A hospedagem custa 12 de ouro.')
  } else if (!s.relics.includes(a.id)) {
    s.relics.push(a.id)
    s.gold += 70
    s.fortune.tokens += 3
    s.fame[f.r]++
    note(relicNames[a.id] + ' • +70 de ouro e 3 fichas')
  } else note('Você já encontrou esta relíquia.')
  save()
}
window.addEventListener('keydown', (e) => {
  if (field && $('field')) {
    let k = e.key.toLowerCase()
    keys[k] = true
    if (k === 'f' && !e.repeat) interact()
    if (k === 'escape') leaveField()
    if (k.startsWith('arrow')) e.preventDefault()
  }
})
window.addEventListener('blur', () => {
  if (field) release()
})
function bulletin() {
  return (
    '<h2>Vozes da estrada</h2><p>A caravana está em <b>' +
    realms[s.caravan][0] +
    '</b> e parte em ' +
    (3 - (s.days % 3)) +
    ' postos. As vilas resolvem os problemas pendentes por conta própria quando o prazo acaba.</p>' +
    card(
      eye('Entregas pessoais • ' + s.shipped.length + '/6') +
        (s.cargo < 0
          ? 'Visite um mensageiro no campo de exploração para aceitar uma entrega.'
          : '<h3>' +
            pilgrim[s.cargo][0] +
            '</h3>' +
            pilgrim[s.cargo][1] +
            '<p>Leve a encomenda a <b>' +
            realms[destination(s.cargo)][0] +
            '</b>.</p>'),
    ) +
    '<hr><div class="grid two">' +
    s.rumors
      .map((n, r) => {
        if (!n) return ''
        const a = localNews[r]
        return card(
          eye(realms[r][0] + ' · ' + n + ' postos restantes') +
            '<h3>' +
            a[0] +
            '</h3><p>' +
            a[1] +
            '</p><div class="stack">' +
            btn(
              a[2] + ' • 2 ervas',
              'respond(s,' + r + ',1);camp(9)',
              'primary',
              s.herb < 2,
            ) +
            btn(a[3] + ' • +65 ouro', 'respond(s,' + r + ',2);camp(9)') +
            '</div><small>Usar ervas dá abrigo e recupera vegetação. Receber ouro reduz as plantas da região.</small>',
        )
      })
      .join('') +
    '</div><hr>' +
    s.feed
      .map(
        ([r, k]) =>
          '<p><b>' +
          realms[r][0] +
          '</b> · ' +
          localNews[r][k ? k + 1 : 4] +
          '</p>',
      )
      .join('')
  )
}
function messenger(r) {
  const done = s.cargo >= 0 && destination(s.cargo) === r
  if (!done && s.cargo >= 0)
    return note(
      'Procure o mensageiro de ' + realms[destination(s.cargo)][0] + '.',
    )
  if (s.shipped.includes(r) && !done)
    return note('A entrega desta vila já foi concluída.')
  field = null
  dialog(
    realms[r][0] + ' • Mensageiro',
    done ? 'Entrega recebida' : pilgrim[r][0],
    '<p>' +
      (done
        ? 'O mensageiro reconhece o lacre e entrega sua recompensa. Você recebe 150 de ouro, 5 ervas e 2 pontos de prestígio.'
        : pilgrim[r][1]) +
      '</p>',
    btn(
      done ? 'Receber recompensa' : 'Aceitar entrega',
      'deliver(s,' + r + ');camp(9)',
      'primary',
    ) + btn('Voltar', 'explore(' + r + ')'),
  )
}
function fieldParty(f, t) {
  const party = [{ x: f.x, y: f.y, c: s.c, id: -1, dir: f.dir }]
  s.team.forEach((id, i) => {
    const a = f.trail[(i + 1) * 7] || { x: 385 - i * 43, y: 666, dir: 1 }
    party.push({ ...a, c: cast[id][1], id })
  })
  for (const a of party.sort((a, b) => a.y - b.y)) {
    person({ ...a, walk: f.walk, max: 1, hp: 1, civil: true }, t)
    if (a.id < 0) ring(a, 20, '#79fce6', '#88ffe619')
    else label(cast[a.id][0], a.x, a.y - 58, '#ffedc9', 12)
  }
}
function fieldWeather(f) {
  const t = f.time,
    r = f.r
  for (let i = 0; i < 120; i++) {
    let x = f.left + ((i * 491 + t * (r === 2 ? 107 : 23)) % 960),
      y =
        f.top +
        ((i * 251 + t * (r === 3 ? 49 : 10) + Math.cos(i + t) * 7) % 560)
    rect(
      x,
      y,
      r === 2 ? 14 : 3,
      3,
      [
        '#f8ec8ca0',
        '#eff9ffb0',
        '#ffe27677',
        '#ffffffb0',
        '#df8fffbc',
        '#ffc372bf',
      ][r],
    )
  }
  for (let i = 0; i < 4; i++) {
    const x = 410 + i * 111,
      y = 174 + (i % 2) * 22
    for (let j = 0; j < 7; j++) {
      let life = (t * 0.4 + j / 7) % 1
      oval(
        x + Math.sin(t + life * 3 + i) * 13 + life * 27,
        y - 120 - life * 85,
        4 + life * 13,
        5 + life * 11,
        '#ebe5db66',
      )
    }
  }
  const alpha = Math.max(0, -Math.cos(s.time / 65))
  g.fillStyle = 'rgba(8,13,66,' + alpha * 0.38 + ')'
  g.fillRect(f.left, f.top, 960, 560)
}
function wagon(x, y, t) {
  g.save()
  g.translate(x, y)
  oval(0, 0, 68, 16, '#15121f5c')
  rect(-58, -47, 116, 34, '#794329')
  for (let i = -3; i <= 3; i++) {
    let h = 51 - Math.abs(i) * 4
    rect(i * 16 - 8, -h - 37, 16, h, i % 2 ? '#b53734' : '#ffd28e')
  }
  for (let j of [-39, 39]) {
    oval(j, -13, 17, 17, '#573428')
    oval(j, -13, 11, 11, '#ab7945')
    oval(j, -13, 5, 5, '#e4bc70')
  }
  oval(-58, -44, 10 + Math.sin(t * 4), 14, '#ffdf70')
  g.restore()
}
function barter(r) {
  field = null
  dialog(
    realms[r][0] + ' • Caravana',
    'Uma parada breve',
    '<p>“Trazemos produtos de onde a estrada ainda está seca. Posso comprar ervas ou vender um pacote antes de levantar acampamento.”</p><p>' +
      s.gold +
      ' ouro • ' +
      s.herb +
      ' ervas</p>',
    btn(
      'Comprar 4 ervas • 32 ouro',
      's.gold-=32;s.herb+=4;save();barter(' + r + ')',
      'primary',
      s.gold < 32,
    ) +
      btn(
        'Vender 4 ervas • 22 ouro',
        's.herb-=4;s.gold+=22;save();barter(' + r + ')',
        '',
        s.herb < 4,
      ) +
      btn('Sair', 'explore(' + r + ')'),
  )
}
