// Cada praça tem três histórias. A entrega, a busca e o conserto podem coexistir.
const cityTales = [
  [
    'Praça das Macieiras',
    'Dora',
    'Nilo',
    'Celina',
    'Esta casca tem o nome do meu filho. Leve ao padeiro, antes que eu esqueça de novo.',
    'É o meu nome. Minha mãe ainda faz aquela torta com sal no lugar de açúcar?',
    'O moinho espalhou as três sementes da última macieira. Vamos plantar uma escola debaixo dela?',
    'sementes',
    'Os sinos engoliram a voz das crianças. Acenda os três lampiões e eu puxo a corda.',
    'Ouvi meu filho rir lá do outro lado do rio.',
  ],
  [
    'Cais das Conchas',
    'Ivo',
    'Dália',
    'Mara',
    'Minha irmã saiu atrás do mar. Leve a bússola dela à carpinteira.',
    'A agulha aponta para casa. Eu quebrei de propósito quando ela tinha seis anos.',
    'Preciso de três conchas para fazer um ouvido novo para o barco. Ele me avisa quando a maré vem.',
    'conchas',
    'Sem luz no cais, os barcos vão encalhar nos telhados. Acenda as balizas.',
    'Ali! A vela azul é do meu pai.',
  ],
  [
    'Pátio das Forjas',
    'Ravi',
    'Zara',
    'Dimas',
    'Meu pai saiu da mina mais novo do que eu. Entregue este retrato à fundidora.',
    'Conheço esse sorriso. Ainda ontem ele me ensinou a assobiar.',
    'Meu relógio perdeu três dentes no poente. Consegue achar as peças?',
    'engrenagens',
    'Quero marcar a hora certa pelo tamanho das sombras. Acenda os três lampiões.',
    'Faltava um minuto. Vou devolvê-lo a quem passou a vida esperando.',
  ],
  [
    'Alameda da Neve',
    'Ema',
    'Luan',
    'Tess',
    'Guardei um floco num envelope. Leve ao copista antes que ele aprenda a voar.',
    'É a caligrafia dela. Diz que nunca teve medo do inverno.',
    'O vento levou três páginas do atlas. Sem elas o norte fica em branco.',
    'páginas',
    'Os monges viajam pelo reflexo da luz no gelo. Acenda os lampiões da praça.',
    'Veja aquelas pegadas. Já voltaram dois.',
  ],
  [
    'Largo das Máscaras',
    'Otto',
    'Mina',
    'Gael',
    'Leve minha máscara à costureira. Hoje quero jantar com o meu próprio rosto.',
    'Eu conhecia cada linha dele. Tinha esquecido as sardas.',
    'Perdi três carretéis da seda que uso para costurar sombras. Você me ajuda?',
    'carretéis',
    'A peça começa quando os três lampiões estiverem acesos. Topa ser meu iluminador?',
    'A primeira fileira inteira está chorando. Era uma comédia!',
  ],
  [
    'Terraço do Farol',
    'Ada',
    'Noé',
    'Sol',
    'Escrevi uma resposta para a onda. Entregue a carta ao guardião.',
    'Diz só “pode entrar”. Era a única coisa que nunca tentamos.',
    'A lente do farol se partiu. Traga os três prismas antes que amanheça.',
    'prismas',
    'Cada luz acesa é um navio que sabe voltar. Ainda faltam três.',
    'As estrelas lá embaixo são os barcos respondendo.',
  ],
]
let city = null
function streets(r = s.where) {
  if (!canTravel(s, r)) r = s.where
  s.lastCity = r
  field = room = b = null
  active = false
  release()
  music('hike')
  if (!Array.isArray(s.streets) || s.streets.length !== 6)
    s.streets = Array.from({ length: 6 }, () => [0, 0, 0])
  if (!Array.isArray(s.streets[r]) || s.streets[r].length !== 3)
    s.streets[r] = [0, 0, 0]
  const q = s.streets[r],
    tale = cityTales[r]
  for (let i = 0; i < 3; i++)
    if (!Number.isInteger(q[i]) || q[i] < 0 || q[i] > 9) q[i] = 0
  const points = [
    [475, 401, tale[1]],
    [237, 266, tale[2]],
    [852, 298, tale[3]],
    [570, 192, 'Campanha'],
    [1030, 495, 'Campo'],
    [116, 515, 'Doca'],
    [339, 574, 'Lia e Bento'],
  ]
  const f = (city = {
    r,
    q,
    tale,
    x: 525,
    y: 478,
    dir: 1,
    time: 0,
    walk: -1,
    last: performance.now(),
    pin: 0,
    places: points.map(([x, y, name], i) => ({ x, y, name, i })),
  })
  ;[
    [139, 374],
    [740, 543],
    [930, 412],
    [339, 263],
    [654, 349],
    [907, 580],
  ].forEach(([x, y], j) =>
    f.places.push({ x, y, i: j + 7, name: j < 3 ? tale[7] : 'Lampião' }),
  )
  f.places.push({
    x: 726,
    y: 227,
    i: 13,
    name: [
      'Quitanda',
      'Peixaria',
      'Cantina',
      'Padaria',
      'Casa de chá',
      'Banca do farol',
    ][r],
  })
  app.innerHTML =
    '<div id="street"><canvas id="square"></canvas><div class="cityTop"><div><small>' +
    realms[r][0] +
    '</small><strong>' +
    tale[0] +
    '</strong></div>' +
    btn('Câmera', 'city.wide=!city.wide') +
    btn('Acampamento', 'exitCity()') +
    '</div><div id="route"></div><div id="streetTalk"></div><div id="streetFoot">' +
    btn('Interagir • F', 'cityUse()', 'primary') +
    '<span id="nearby"></span></div></div>'
  const el = $('square')
  el.onpointerdown = (e) => {
    const rect = el.getBoundingClientRect(),
      u = ((e.clientX - rect.left) * el.width) / rect.width,
      v = ((e.clientY - rect.top) * el.height) / rect.height
    const hit = f.places
      .filter((a) => shown(f, a))
      .map((a) => {
        const pt = cityProject(f, a, 40)
        return [a, Math.hypot(pt.x - u, pt.y - v)]
      })
      .sort((a, b) => a[1] - b[1])[0]
    if (hit && hit[1] < 64) return cityGo(hit[0].i)
    const pt =
      el.dataset.renderer === 'three'
        ? stage3D.pick(u, v)
        : { x: u - f.ox, y: v - f.oy }
    cityClose()
    f.target = { x: limit(pt.x, 73, 1030), y: limit(pt.y, 185, 610) }
  }
  cityRoute()
  cityTick(f, performance.now())
  save()
}
function exitCity() {
  city = null
  release()
  camp()
}
function shown(f, a) {
  if (a.i === 6) return !s.met.includes(0) || !s.met.includes(1)
  if (a.i < 7 || a.i === 13) return true
  const j = a.i < 10 ? 1 : 2
  return f.q[j] > 0 && f.q[j] < 8 && !((f.q[j] - 1) & (1 << ((a.i - 7) % 3)))
}
function cityProject(f, a, y) {
  return $('square').dataset.renderer === 'three'
    ? stage3D.project(a.x, a.y, y)
    : { x: a.x + f.ox, y: a.y + f.oy - y }
}
function cityClose() {
  $('streetTalk').innerHTML = ''
  city.target = null
  release()
}
function cityGo(i) {
  cityClose()
  const a = city.places[i]
  if (shown(city, a)) city.target = { ...a }
}
function cityRoute() {
  const f = city,
    q = f.q
  const j = q.findIndex((x) => x > 0 && x < 9)
  let i = j < 0 ? q.indexOf(0) : j,
    desc = 'Conversar com '
  if (j === 0 && q[0] === 1) {
    i = 1
    desc = 'Entregar para '
  }
  if (j > 0 && q[j] < 8) {
    const list = f.places.filter(
      (a) =>
        a.i >= (j === 1 ? 7 : 10) && a.i < (j === 1 ? 10 : 13) && shown(f, a),
    )
    i = list.sort((a, b) => dist(f, a) - dist(f, b))[0].i
    desc = (j === 1 ? 'Recolher ' : 'Acender ') + (3 - list.length) + '/3 · '
  }
  if (j >= 0 && q[j] === 8) desc = 'Voltar a '
  if (i < 0) {
    i = 3
    desc = 'Seguir para a '
  }
  f.pin = i
  $('route').innerHTML =
    btn('◆ ' + desc + f.places[i].name + '  →', 'cityGo(' + i + ')') +
    btn('Doca', 'cityGo(5)') +
    btn('Campo', 'cityGo(4)') +
    btn('Campanha', 'cityGo(3)') +
    (shown(f, f.places[6]) ? btn('Aliados', 'cityGo(6)') : '')
}
function citySay(name, line, actions = '') {
  cityClose()
  $('streetTalk').innerHTML =
    '<strong>' +
    name +
    '</strong><p>' +
    line +
    '</p>' +
    row(actions + btn('Fechar', 'cityClose()'))
}
function cityAccept(i) {
  const f = city
  if (f.focus?.i !== i || f.q[i]) return
  f.q[i] = 1
  save()
  cityRoute()
  cityClose()
  note('Pedido aceito • toque no objetivo para caminhar')
}
function cityUse() {
  const f = city,
    a = f?.focus
  if (!a) return cityGo(f.pin)
  const { i, name } = a,
    { q, tale: t, r } = f
  if (i === 3)
    return citySay(
      'Guarda',
      'A estrada leva a ' + realms[r][0] + '.',
      btn('Partir', 'cityBattle()', 'primary'),
    )
  if (i === 4) {
    city = null
    return explore(r)
  }
  if (i === 5)
    return citySay(
      'Barqueira',
      'Para onde vamos?',
      cityTales
        .map((_, k) =>
          k !== r && canTravel(s, k)
            ? btn(realms[k][0], 'streets(' + k + ')')
            : '',
        )
        .join(''),
    )
  if (i === 6) {
    for (const k of [0, 1]) if (!s.met.includes(k)) recruit(s, k)
    save()
    cityRoute()
    return citySay(
      'Lia',
      'Bento, guarda o mapa. Vamos juntos! Se a equipe estiver cheia, esperamos no acampamento.',
    )
  }
  if (i === 13)
    return citySay(
      name,
      [
        'Maçãs do pomar, colhidas hoje.',
        'O caldo sai quente até na maré baixa.',
        'O melhor pão de cobre da cidade.',
        'Quer um bolinho de neve? O recheio é de mel.',
        'Uma xícara para cada máscara.',
        'Hoje tem ensopado de algas.',
      ][r],
      btn('Comprar 2 ervas • 18 ouro', 'streetShop()', 'primary', s.gold < 18),
    )
  if (i >= 7) {
    if (!shown(f, a)) return
    const j = i < 10 ? 1 : 2
    q[j] += 1 << ((i - 7) % 3)
    save()
    cityClose()
    cityRoute()
    return note(
      q[j] === 8
        ? 'Tudo pronto! Volte a ' + t[j + 1]
        : j === 1
          ? 'Objeto recolhido'
          : 'Lampião aceso',
    )
  }
  if (i === 1 && q[0] === 1) {
    q[0] = 8
    save()
    cityRoute()
    return citySay(name, t[5], btn('Voltar a ' + t[1], 'cityGo(0)', 'primary'))
  }
  if (!q[i])
    return citySay(
      name,
      t[[4, 6, 8][i]] + '<br><small>Recompensa • 45 ouro e 2 fichas</small>',
      btn('Aceitar missão', 'cityAccept(' + i + ')', 'primary'),
    )
  if (q[i] === 8) {
    q[i] = 9
    s.gold += 45
    s.fortune.tokens += 2
    save()
    cityRoute()
    return citySay(
      name,
      [
        'Vou guardar esse recado perto do coração.',
        'Você encontrou tudo! Fique com a minha parte.',
        t[9],
      ][i] + '<br>+45 ouro · +2 fichas',
    )
  }
  citySay(
    name,
    q[i] === 9
      ? [
          'Tenho contado sua história para quem passa.',
          'Ainda bem que você voltou à praça.',
          'Daqui a luz chega até o palácio.',
        ][i]
      : t[[4, 6, 8][i]],
  )
}
function streetShop() {
  if (city?.focus?.i !== 13 || s.gold < 18) return
  s.gold -= 18
  s.herb += 2
  save()
  cityClose()
  note('+2 ervas')
}
function cityBattle() {
  const r = city.r
  if (!travel(s, r)) return note('A campanha deste reino terminou.')
  city = null
  play()
}
function cityTick(f, t) {
  const el = $('square')
  if (!el || city !== f) return
  const dt = limit((t - f.last) / 1000, 0, 0.08)
  f.last = t
  f.time += dt
  let dx = +!!(keys.d || keys.arrowright) - !!(keys.a || keys.arrowleft),
    dy = +!!(keys.s || keys.arrowdown) - !!(keys.w || keys.arrowup)
  if (dx || dy) {
    f.target = null
    $('streetTalk').innerHTML = ''
  }
  let use = null
  if (f.target) {
    if (dist(f, f.target) < (f.target.i === undefined ? 5 : 58)) {
      use = f.target.i
      f.target = null
    } else {
      dx = f.target.x - f.x
      dy = f.target.y - f.y
    }
  }
  const d = Math.hypot(dx, dy)
  if (d) {
    const k = Math.min(225 * dt, d > 1.5 ? d : Infinity) / d
    f.x = limit(f.x + dx * k, 73, 1030)
    f.y = limit(f.y + dy * k, 185, 610)
    if (dx) f.dir = Math.sign(dx)
    f.walk = f.time
  }
  const near = f.places
    .filter((a) => shown(f, a) && dist(a, f) < 84)
    .sort((a, b) => dist(a, f) - dist(b, f))[0]
  f.focus = near
  $('nearby').textContent = near?.name || 'Toque no chão ou use WASD'
  if (use != null) {
    f.focus = f.places[use]
    cityUse()
    if (city !== f) return
  }
  const width = Math.round(850 * limit(innerWidth / innerHeight, 0.47, 1.85))
  if (el.width !== width || el.height !== 850) {
    el.width = width
    el.height = 850
  }
  if (!stage3D.plaza(el, f)) cityFlat(el, f)
  requestAnimationFrame((n) => cityTick(f, n))
}
function cityFlat(el, f) {
  const c = el.getContext('2d')
  f.ox = el.width / 2 - f.x
  f.oy = 455 - f.y
  c.fillStyle = '#2c5451'
  c.fillRect(0, 0, el.width, 850)
  c.fillStyle = '#96755c'
  c.fillRect(f.ox + 57, f.oy + 165, 1000, 470)
  c.textAlign = 'center'
  c.font = 'bold 17px sans-serif'
  for (const a of [
    ...f.places.filter((a) => shown(f, a)),
    { x: f.x, y: f.y, name: 'Você' },
  ]) {
    c.fillStyle = a === f.places[f.pin] ? '#ffdc69' : 'white'
    c.fillText(a.name, a.x + f.ox, a.y + f.oy - 30)
    c.fillRect(a.x + f.ox - 8, a.y + f.oy - 20, 16, 20)
  }
}
window.addEventListener('keydown', (e) => {
  if (!city || !$('square')) return
  const key = e.key.toLowerCase()
  if (key.startsWith('arrow')) e.preventDefault()
  keys[key] = true
  if (key === 'f' && !e.repeat) {
    if ($('streetTalk').innerHTML)
      $('streetTalk').querySelector('button').click()
    else cityUse()
  }
  if (key === 'escape') cityClose()
})
