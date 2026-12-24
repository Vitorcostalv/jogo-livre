// Interior em escala de personagem. Os móveis delimitam as áreas de circulação.
let room = null
const furniture = [
  { x: 180, y: 255, w: 178, h: 150, name: 'Cama', action: 'Dormir' },
  { x: 438, y: 173, w: 152, h: 60, name: 'Estante', action: 'Ler' },
  { x: 773, y: 181, w: 173, h: 73, name: 'Lareira', action: 'Aquecer' },
  { x: 654, y: 409, w: 211, h: 88, name: 'Mesa', action: 'Jantar' },
  { x: 166, y: 454, w: 110, h: 65, name: 'Baú', action: 'Mudar decoração' },
]
const furnishing = ['#b44935', '#217b86', '#5d488a', '#478455']
function inside() {
  if (!s.house) return
  release()
  b = null
  music('hearth')
  page(
    '<header><div>' +
      eye('Vila do Farol') +
      '<h3>Casa das Hortênsias</h3></div>' +
      btn('Sair de casa', 'leaveRoom()') +
      '</header><div class="view"><canvas id="field" width="960" height="560"></canvas></div><div class="hudfield">' +
      btn('Interagir', 'roomUse()', 'primary') +
      '<span id="roomHint"></span></div><p>Use WASD ou toque no chão. Aproxime-se dos móveis, do gato ou de quem mora com você. Interaja com F.</p>',
  )
  const r = (room = {
    x: 397,
    y: 445,
    walk: -1,
    dir: 1,
    time: 0,
    last: performance.now(),
    target: null,
    spouse: { x: 610, y: 295, dir: 1, walk: -1 },
    cat: { x: 250, y: 379, dir: 1 },
    focus: null,
  })
  $('field').onpointerdown = (e) => {
    const box = e.target.getBoundingClientRect()
    const point = {
      x: ((e.clientX - box.left) * 960) / box.width,
      y: ((e.clientY - box.top) * 560) / box.height,
    }
    if (e.target.dataset.renderer === 'three')
      Object.assign(point, stage3D.pick(point.x, point.y))
    let obj = furniture.find(
      (v) =>
        Math.abs(v.x - point.x) < v.w / 2 &&
        Math.abs(v.y - point.y) < v.h / 2 + 25,
    )
    if (obj) point.y = obj.y + obj.h / 2 + 22
    point.x = limit(point.x, 62, 898)
    point.y = limit(point.y, 201, 503)
    r.target = point
  }
  drawRoom(r)
  requestAnimationFrame((t) => roomLoop(t, r))
}
function leaveRoom() {
  room = null
  release()
  camp(4)
}
function roomUse() {
  const a = room?.focus
  if (!a) return note('Chegue mais perto de um móvel ou morador.')
  if (a.name === 'Baú') {
    s.decor = ((s.decor || 0) + 1) % 4
    save()
    note('Tecido trocado.')
    return
  }
  if (a.name === 'Gato') {
    room.cat.happy = room.time + 3
    note('O gato se espreguiça e encosta a cabeça na sua mão.')
    return
  }
  if (a.name === 'Cama') {
    room = null
    release()
    rest()
    return
  }
  if (a.name === 'Companhia') {
    room = null
    release()
    talk(s.spouse)
    return
  }
  if (s.spouse >= 0) {
    room = null
    release()
    atHome(a.name === 'Mesa' ? 1 : a.name === 'Estante' ? 2 : 3)
    return
  }
  if (a.name === 'Estante') {
    room = null
    release()
    camp(5)
    return
  }
  if (a.name === 'Mesa') {
    s.feast = Math.max(s.feast, 3)
    save()
    note('Refeição preparada. Vida reforçada por três postos.')
    return
  }
  note('A lenha estala. Lá fora, o vento virou para o mar.')
}
function roomStep(a, target, dt, t, pace) {
  const dx = target.x - a.x,
    dy = target.y - a.y,
    d = Math.hypot(dx, dy)
  if (d < 4) return
  const step = Math.min(d, pace * dt)
  const occupied = (x, y) =>
    furniture.some(
      (v) =>
        Math.abs(x - v.x) < v.w / 2 + 10 && Math.abs(y - v.y) < v.h / 2 + 6,
    )
  let x = limit(a.x + (dx / d) * step, 61, 899),
    y = limit(a.y + (dy / d) * step, 198, 510)
  if (!occupied(x, a.y)) a.x = x
  if (!occupied(a.x, y)) a.y = y
  a.walk = t
  if (dx) a.dir = Math.sign(dx)
}
function roomLoop(t, r) {
  if (room !== r || !$('field')) return
  const dt = limit((t - r.last) / 1000, 0, 0.06)
  r.time += dt
  r.last = t
  const x =
    Number(!!(keys.d || keys.arrowright)) - Number(!!(keys.a || keys.arrowleft))
  const y =
    Number(!!(keys.s || keys.arrowdown)) - Number(!!(keys.w || keys.arrowup))
  if (x || y) r.target = { x: r.x + x * 13, y: r.y + y * 13 }
  if (r.target) {
    roomStep(r, r.target, dt, r.time, 215)
    if (dist(r, r.target) < 6 || x || y) r.target = null
  }
  let route = [
    [440, 253],
    [760, 264],
    [809, 333],
    [460, 337],
  ]
  const goal = route[Math.floor(r.time / 6) % 4]
  if (s.spouse >= 0)
    roomStep(r.spouse, { x: goal[0], y: goal[1] }, dt, r.time, 85)
  const spot =
    r.cat.happy > r.time
      ? { x: r.x - 21, y: r.y }
      : [
          { x: 735, y: 300 },
          { x: 251, y: 389 },
        ][Math.floor(r.time / 10) % 2]
  roomStep(r.cat, spot, dt, r.time, 77)
  drawRoom(r)
  requestAnimationFrame((n) => roomLoop(n, r))
}
function drawRoom(r) {
  g = $('field').getContext('2d')
  const t = r.time,
    color = furnishing[s.decor || 0]
  const three = stage3D.interior($('field'), r)
  if (!three) {
    rect(0, 0, 960, 560, '#101620')
    for (let j = 0; j < 16; j++)
      for (let i = 0; i < 10; i++) {
        const x = 26 + i * 103 - (j % 2) * 40,
          y = 156 + j * 24
        rect(x, y, 102, 23, (i + j) % 2 ? '#86523b' : '#915e40')
        rect(x + 12, y + 4, 56, 2, '#f0b97c22')
      }
    for (let i = 0; i < 18; i++) {
      rect(24 + i * 51, 24, 49, 145, i % 2 ? '#684030' : '#774832')
      rect(27 + i * 51, 24, 3, 143, '#8e5942')
    }
    for (const x of [13, 919]) rect(x, 16, 28, 524, '#39262a')
    rect(15, 10, 930, 20, '#533228')
    rect(15, 153, 930, 19, '#482c28')
    rect(13, 522, 932, 20, '#3c2527')
    rect(351, 522, 114, 20, '#a07143')
    for (const x of [129, 550]) {
      rect(x - 10, 38, 118, 110, '#45282a')
      rect(x, 43, 98, 96, '#314867')
      oval(x + 60, 75, 19, 19, '#fff3be')
      for (let k = 0; k < 25; k++) {
        let y = 45 + ((k * 49 + t * 105) % 88)
        rect(x + ((k * 59) % 95), y, 2, 7, '#a6e7ff77')
      }
      rect(x + 45, 42, 7, 97, '#674137')
      rect(x, 90, 98, 6, '#674137')
      for (const d of [0, 78]) rect(x + d, 40, 19 + Math.sin(t) * 3, 102, color)
    }
    rect(300, 240, 453, 239, '#503431')
    rect(306, 246, 441, 227, color)
    for (let x = 310; x < 740; x += 24)
      for (let y of [256, 454]) rect(x, y, 14, 7, '#f9cb89')
    rect(91, 176, 178, 150, '#49322d')
    rect(98, 181, 164, 128, '#e6c898')
    for (let x of [106, 188]) rect(x, 186, 67, 33, '#ffebbf')
    rect(100, 226, 160, 79, color)
    rect(100, 237, 160, 7, '#efb771')
    rect(360, 40, 155, 158, '#3c2525')
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 11; k++) {
        let h = 24 + ((k * 7 + j * 4) % 16)
        rect(
          368 + 13 * k,
          85 + 46 * j - h,
          11,
          h,
          ['#bf7650', '#448083', '#d5ac64', '#8f4451'][(k + j) % 4],
        )
      }
    rect(683, 60, 180, 151, '#5b5260')
    rect(698, 70, 150, 120, '#77646a')
    rect(714, 98, 116, 98, '#261723')
    rect(671, 60, 204, 14, '#ab8153')
    for (let j = 0; j < 13; j++) {
      let x = 727 + j * 7,
        h = 22 + Math.sin(j + t * 6) * 11 + Math.abs(Math.cos(t * 4 + j)) * 23
      oval(x, 175 - h / 2, 9, h / 2, '#ff6633')
      oval(x, 176 - h / 4, 7, h / 3, '#ffd670')
    }
    const light = g.createRadialGradient(
      773,
      177,
      13,
      773,
      177,
      220 + Math.sin(t * 4) * 16,
    )
    light.addColorStop(0, '#ffb65455')
    light.addColorStop(1, '#ffba5200')
    rect(520, 0, 430, 410, light)
    rect(550, 366, 210, 94, '#573324')
    rect(550, 352, 210, 91, '#bd7951')
    for (let x of [594, 708]) {
      oval(x, 393, 29, 22, '#f4d6a8')
      oval(x, 393, 21, 15, '#9b4f33')
    }
    for (let i = 0; i < 3; i++)
      oval(
        595 + Math.sin(t * 2 + i) * 6,
        377 - ((t * 17 + i * 10) % 30),
        5,
        5,
        '#ffeed65c',
      )
    rect(111, 421, 110, 65, '#65372b')
    rect(111, 432, 110, 10, '#d6a655')
    rect(160, 434, 14, 16, '#ffe496')
    let cat = r.cat
    rect(cat.x - 12, cat.y - 13, 25, 13, '#d48a54')
    rect(cat.x + cat.dir * 10 - 6, cat.y - 22, 14, 13, '#ffce80')
    line(
      cat.x - cat.dir * 12,
      cat.y - 5,
      cat.x - cat.dir * 19,
      cat.y - 21 + Math.sin(t * 5) * 4,
      '#d48a54',
      5,
    )
    if (cat.happy > t) label('♥', cat.x, cat.y - 32, '#ff8079', 20)
    if (s.spouse >= 0) {
      person(
        {
          ...r.spouse,
          c: cast[s.spouse][1],
          civil: true,
          id: s.spouse,
          hp: 1,
          max: 1,
        },
        t,
      )
      label(cast[s.spouse][0], r.spouse.x, r.spouse.y - 62, '#fff5b3', 14)
    }
    person({ ...r, c: s.c, civil: true, id: -1, hp: 1, max: 1 }, t)
  }
  const objects = [
    ...furniture,
    { ...r.cat, name: 'Gato', action: 'Fazer carinho', w: 18, h: 18 },
  ]
  if (s.spouse >= 0)
    objects.push({
      ...r.spouse,
      name: 'Companhia',
      action: 'Conversar com ' + cast[s.spouse][0],
      w: 28,
      h: 36,
    })
  r.focus = objects
    .map((v) => ({
      ...v,
      d: Math.hypot(
        Math.max(0, Math.abs(r.x - v.x) - v.w / 2),
        Math.max(0, Math.abs(r.y - v.y) - v.h / 2),
      ),
    }))
    .sort((a, b) => a.d - b.d)
    .find((v) => v.d < 72)
  $('roomHint').textContent = r.focus
    ? r.focus.action
    : 'Cama · Estante · Lareira · Mesa · Baú'
  if (r.focus && !three)
    label(
      '◆',
      r.focus.x,
      r.focus.y - r.focus.h / 2 - 28 + Math.sin(t * 3) * 3,
      '#ffdd66',
      17,
    )
}
window.addEventListener('keydown', (e) => {
  if (!room || !$('field')) return
  const k = e.key.toLowerCase()
  keys[k] = true
  if (k === 'f' && !e.repeat) roomUse()
  if (k === 'escape') leaveRoom()
  if (k.startsWith('arrow')) e.preventDefault()
})
window.addEventListener('blur', () => {
  if (room) release()
})
