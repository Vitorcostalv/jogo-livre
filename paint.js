const palettes = [
  [
    '#527b48',
    '#436b40',
    '#63894b',
    '#b39762',
    '#193f37',
    '#285749',
    '#3d7650',
    '#79a353',
  ],
  [
    '#538f89',
    '#437f81',
    '#73a69a',
    '#d7b579',
    '#153c52',
    '#1a5e66',
    '#268a82',
    '#95c88d',
  ],
  [
    '#bc7045',
    '#ae603c',
    '#ce8050',
    '#f0b565',
    '#6a3732',
    '#954533',
    '#c75528',
    '#ffb949',
  ],
  [
    '#b1cdd7',
    '#91b5c9',
    '#c5dfdf',
    '#8ca0b0',
    '#294265',
    '#41688a',
    '#7196ae',
    '#e1f5f9',
  ],
  [
    '#655171',
    '#584461',
    '#775879',
    '#ab7782',
    '#281e45',
    '#472b60',
    '#86457e',
    '#e986aa',
  ],
  [
    '#92844b',
    '#81783e',
    '#b19c52',
    '#d6b775',
    '#4c3935',
    '#98512f',
    '#d68a32',
    '#ffda69',
  ],
]
let g, ground
function rect(x, y, w, h, c) {
  g.fillStyle = c
  g.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h))
}
function oval(x, y, w, h, c) {
  g.fillStyle = c
  g.beginPath()
  g.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
  g.fill()
}
function line(x, y, X, Y, c, w = 2) {
  g.strokeStyle = c
  g.lineWidth = w
  g.beginPath()
  g.moveTo(x, y)
  g.lineTo(X, Y)
  g.stroke()
}
function label(t, x, y, c = '#fff4d5', sz = 13) {
  g.textAlign = 'center'
  g.font = 'bold ' + sz + 'px system-ui'
  g.lineWidth = 3
  g.strokeStyle = '#081920'
  g.strokeText(t, x, y)
  g.fillStyle = c
  g.fillText(t, x, y)
}
function ring(a, r, c, f) {
  oval(a.x, a.y, r, r, f)
  g.lineWidth = 2
  g.strokeStyle = c
  g.stroke()
}
function tree(x, y, p, size = 1) {
  g.save()
  g.translate(Math.round(x), Math.round(y))
  g.scale(size, size)
  oval(0, 1, 36, 13, '#06142055')
  rect(-7, -36, 14, 39, '#3a2924')
  rect(-2, -34, 6, 34, '#85533b')
  for (let i = 0; i < 3; i++) {
    let w = 38 - 7 * i,
      h = -21 - i * 26
    for (let j = 0; j < 8; j++) {
      let v = Math.round((w * (8 - j)) / 24) * 3
      rect(-v, h - j * 6, 2 * v, 9, p[4])
      rect(-v + 3, h - j * 6, 1.5 * v, 6, p[5])
      rect(-v + 3, h - j * 6, Math.max(3, v * 0.62), 5, p[6])
      if ((j + i) % 3 === 0) rect(-v + 3, h - j * 6, v * 0.38, 4, p[7])
    }
  }
  g.restore()
}
function pillar(x, y, p) {
  oval(x, y, 34, 13, '#0b152960')
  for (let j = 0; j < 6; j++) {
    let w = j === 0 || j === 5 ? 29 : 22
    rect(x - w, y - 14 * j - 13, w * 2, 15, '#303745')
    rect(x - w + 2, y - j * 14 - 13, w * 1.7, 13, '#707985')
    rect(x - w + 2, y - j * 14 - 13, w * 0.45, 13, '#969b9f')
    rect(x - 2, y - j * 14 - 13, 3, 13, '#444f61')
  }
  rect(x - 29, y - 89, 58, 8, '#c1b090')
  for (let j = -1; j <= 1; j++) rect(x + j * 22 - 7, y - 102, 14, 14, '#9ca0a4')
  rect(x - 11, y - 79, 22, 44, p[4])
  rect(x - 8, y - 78, 16, 40, p[6])
  rect(x - 3, y - 66, 6, 12, '#ffdc80')
}
function cacheLand(b) {
  ground = document.createElement('canvas')
  ground.width = 1080
  ground.height = 760
  g = ground.getContext('2d')
  const p = palettes[b.m.r],
    random = rng(b.m.r * 336 + b.m.ch * 1000 + b.m.k * 6 + b.walls.length),
    palace = b.m.k === 5
  rect(0, 0, 1080, 760, p[0])
  for (let i = 0; i < 1450; i++) {
    let x = random() * 1080,
      y = random() * 760
    rect(
      x,
      y,
      10 + random() * 40,
      6 + random() * 14,
      p[random() > 0.55 ? 1 : 2],
    )
  }
  for (let node of b.nodes) {
    for (let i = 0; i < 900; i++) {
      let f = random(),
        x = 540 + (node.x - 540) * f + (random() - 0.5) * 89,
        y = 390 + (node.y - 390) * f + (random() - 0.5) * 80
      rect(x, y, 10 + random() * 14, 8, p[3])
    }
  }
  if (palace) {
    for (let i = 0; i < 760; i += 32)
      for (let j = 0; j < 1100; j += 48)
        rect(j, i, 47, 31, random() > 0.5 ? '#404255' : '#45485c')
    rect(428, 0, 224, 760, p[4])
    rect(442, 0, 196, 760, p[6])
    for (let x of [435, 637]) rect(x, 0, 4, 760, '#ecbe65')
    for (let x of [461, 619])
      for (let y = 4; y < 760; y += 39) {
        g.save()
        g.translate(x, y)
        g.rotate(Math.PI / 4)
        rect(-7, -7, 14, 14, '#fac671')
        rect(-4, -4, 8, 8, p[4])
        g.restore()
      }
    for (let step = 0; step < 5; step++) {
      let w = 160 - step * 13
      rect(540 - w, 66 - step * 14, w * 2, 14, '#242231')
      rect(540 - w, 66 - step * 14, w * 2, 8, '#67697b')
    }
    for (let x of [120, 300, 780, 960]) {
      rect(x - 32, 0, 64, 94, p[4])
      rect(x - 28, 0, 56, 88, p[6])
      rect(x - 2, 24, 4, 52, '#ffe09b')
      g.save()
      g.translate(x, 46)
      g.rotate(Math.PI / 4)
      rect(-13, -13, 26, 26, '#efc25f')
      rect(-8, -8, 16, 16, p[4])
      g.restore()
    }
    for (let x of [364, 716]) {
      pillar(x, 113, p)
      oval(x, 15, 16, 22, '#ff8b38')
      oval(x, 18, 8, 12, '#fff896')
    }
  }
  for (let i = 0; i < 3600; i++) {
    let x = random() * 1080,
      y = random() * 760
    if (!palace && random() < 0.38) {
      rect(x, y, 3, 6, p[1])
      rect(x + 4, y + 2, 3, 4, p[2])
      if (random() < 0.2)
        rect(x, y - 1, 4, 3, random() > 0.5 ? '#ffe4a1' : '#fa9784')
    } else
      rect(
        x,
        y,
        random() * 8 + 1,
        3,
        random() > 0.5 ? '#fff9c523' : '#21152c24',
      )
  }
  for (let x = 0; x <= 1080; x += 50)
    palace ? pillar(x, 24, p) : tree(x, 20 + random() * 14, p)
  for (let x of [0, 1080])
    for (let y = 80; y < 850; y += 68) palace ? pillar(x, y, p) : tree(x, y, p)
  for (const w of b.walls) {
    oval(w.x, w.y, w.r + 9, w.r * 0.69, '#081e2255')
    if (!palace) {
      for (let i = 0; i < 7; i++)
        rect(w.x - 28 + random() * 49, w.y + random() * 18, 7, 7, p[7])
    }
  }
}
function bar(x, y, w, v, c) {
  rect(x - w / 2 - 2, y - 2, w + 4, 8, '#0b1421')
  rect(x - w / 2, y, w, 4, '#582e37')
  rect(x - w / 2, y, w * limit(v, 0, 1), 4, c)
}
function person(a, now, main = false) {
  const enemy = a.kind !== undefined,
    k = enemy ? a.kind : a.c
  const colors = [
    '#d26047',
    '#c26a3e',
    '#b55559',
    '#b572ce',
    '#b4abb0',
    '#69a387',
  ]
  const cloth = enemy
      ? colors[k] ||
        ['#76ba52', '#5fb9e8', '#ff6124', '#b9e7f7', '#ac65dd', '#ffc451'][
          k - 6
        ] ||
        '#eb4b41'
      : classes[k][1],
    hair = enemy
      ? '#502f38'
      : [
          '#202431',
          '#b54824',
          '#ede3fa',
          '#692f27',
          '#34202b',
          '#6cb977',
          '#b04b23',
          '#5d315e',
          '#f8cf79',
        ][k]
  const skin = enemy ? '#91807c' : k === 0 || k === 4 ? '#a6654d' : '#f4bc89'
  const ink = '#131826',
    armed = [0, 3, 6, 8].includes(k)
  if (a.royal) {
    g.save()
    g.translate(a.x, a.y - 40)
    for (let i = 0; i < 12; i++) {
      g.rotate(Math.PI / 6)
      rect(-2, -69, 4, 14, '#fcd881')
    }
    g.restore()
  }
  let walk = now - a.walk < 0.13 ? Math.round(3 * Math.sin(now * 18)) : 0
  g.save()
  g.translate(Math.round(a.x), Math.round(a.y))
  g.scale(a.dir * (a.boss ? 1.6 : 1), a.boss ? 1.6 : 1)
  oval(0, 0, 19, 7, '#10152370')
  if (a.hp <= 0) {
    g.rotate(1.57)
    g.globalAlpha = 0.6
  }
  if (a.inv > 0.4) ring({ x: 0, y: -20 }, 29, '#85ffff', '#9efaff21')
  g.translate(0, -Math.abs(walk))
  rect(-12, -20, 9, 19 + walk, ink)
  rect(3, -20, 9, 19 - walk, ink)
  rect(-9, -12, 6, 6, '#774a34')
  rect(5, -12, 6, 6, '#774a34')
  rect(-16, -33, 31, 21, ink)
  rect(-13, -31, 26, 16, cloth)
  rect(-7, -28, 18, 12, '#344359')
  rect(-11, -19, 22, 4, '#804530')
  rect(0, -19, 5, 4, '#ffdb76')
  rect(-19, -30, 9, 12, ink)
  rect(-17, -29, 6, 8, cloth)
  rect(-16, -49, 30, 20, ink)
  rect(-13, -51, 24, 6, ink)
  rect(-13, -46, 25, 15, hair)
  rect(-6, -43, 19, 12, skin)
  rect(-3, -40, 3, 5, ink)
  rect(9, -40, 3, 5, ink)
  rect(-13, -48, 23, 6, hair)
  rect(-10, -45, 6, 10, hair)
  if ((enemy && !a.royal) || k === 0 || k === 8) {
    rect(-14, -48, 28, 9, '#596478')
    rect(-11, -49, 22, 4, '#9cabb8')
    rect(-10, -35, 24, 5, ink)
    rect(-4, -39, 4, 3, enemy ? '#ff6550' : '#ecfcff')
  }
  if (k === 7 || (k === 2 && !enemy)) {
    for (let i = 0; i < 5; i++)
      rect(-20 + i * 3, -47 - i * 4, 38 - i * 7, 5, cloth)
  }
  if (a.royal) {
    rect(-14, -48, 28, 8, cloth)
    rect(-16, -44, 6, 28, cloth)
    rect(0, -41, 6, 3, '#fff1aa')
  }
  if (a.boss || a.veteran || (!enemy && k === 4)) {
    rect(-14, -50, 28, 6, '#ffbf4e')
    for (let j = -1; j <= 1; j++) rect(j * 11 - 3, -57, 5, 9, '#ffe6a0')
  }
  rect(-14, -32, 28, 5, cloth)
  rect(-24, -32 + walk, 13, 5, cloth)
  if (k === 1) {
    line(16, -43, 25, -24, '#814524', 4)
    line(25, -24, 16, -7, '#814524', 4)
    line(16, -43, 16, -7, '#f1c394', 1)
  } else if (armed || enemy) {
    rect(18, -45, 6, 24, '#afd5dc')
    rect(18, -44, 3, 20, 'white')
    rect(13, -23, 16, 4, '#edb555')
    if (k === 6) rect(11, -43, 19, 12, '#91b4cd')
  } else {
    rect(18, -45, 4, 40, '#864827')
    rect(15, -49, 10, 10, cloth)
    rect(17, -48, 4, 5, 'white')
  }
  rect(13, -24, 7, 7, skin)
  g.restore()
  if (a.hp > 0) {
    if (a.veteran)
      label(foes[a.kind] + ' ★', a.x, Math.max(18, a.y - 69), '#ffdd91', 12)
    if (a.boss)
      label(traits[a.trait], a.x, Math.max(16, a.y - 130), '#ffbc9a', 12)
    bar(
      a.x,
      a.y - (a.boss ? 105 : 62),
      a.boss ? 96 : 39,
      a.hp / a.max,
      enemy ? '#ff6d57' : main ? '#6fffe1' : '#92d7f5',
    )
    if (main || a.boss || !enemy)
      label(
        a.name || (main ? 'Você' : enemy ? 'Chefe' : cast[a.id][0]),
        a.x,
        a.y - (a.boss ? 113 : 69),
        '#fff2bf',
        12,
      )
  }
}
function render(canvas, s, b) {
  if (!ground) cacheLand(b)
  g = canvas.getContext('2d')
  g.drawImage(ground, 0, 0)
  const p = palettes[b.m.r],
    now = b.elapsed
  if (![3, 5].includes(b.type))
    b.nodes.forEach((n, i) => {
      let c = n.open
        ? '#87ffb9'
        : b.type === 4 && i !== b.done
          ? '#b4a99b'
          : '#ffe494'
      ring(n, 60, c, n.open ? '#50f39525' : '#ffbd3d23')
      if (!n.open) {
        if (b.type === 0) {
          for (let j = -4; j <= 4; j++) {
            let w = 5 - Math.abs(j)
            rect(n.x - w * 3, n.y - 20 + j * 5, w * 6, 5, '#7e47ca')
            rect(n.x - w * 2, n.y - 20 + j * 5, w * 3, 5, '#e5a4ff')
          }
          bar(n.x, n.y - 50, 45, n.hp / Math.ceil(100 * power(s)), c)
        } else
          label(
            b.type === 2
              ? Math.ceil(5 - n.charge) + 's'
              : b.type === 1
                ? 'SOS'
                : i + 1,
            n.x,
            n.y + 5,
            c,
            21,
          )
      }
    })
  for (let a of b.plants) {
    rect(a.x - 5, a.y - 7, 10, 9, '#144b31')
    rect(a.x - 7, a.y - 9, 5, 5, '#91da65')
    rect(a.x + 2, a.y - 12, 7, 7, '#e3ff7d')
    rect(a.x - 3, a.y - 14, 5, 5, '#fff4b8')
  }
  for (let a of b.animals)
    if (a.hp && b.m.k !== 5) {
      let c = a.wolf ? '#414356' : '#f1dfbc'
      oval(a.x, a.y, 13, 4, '#14213455')
      rect(a.x - 9, a.y - 10, 18, 10, c)
      rect(a.x + 6 * a.dir - 4, a.y - 15, 9, 8, c)
      rect(a.x + 6 * a.dir - 4, a.y - 20, 3, 6, c)
    }
  for (let z of b.zones) {
    ring(z, z.r, '#ff8b76', '#ed292947')
    oval(
      z.x,
      z.y,
      z.r * (1 - z.t / z.total),
      z.r * (1 - z.t / z.total),
      '#ff483967',
    )
  }
  ring(b.p, 23, '#76fff4', '#00cece21')
  let all = [...b.walls, ...b.party, ...b.enemies]
  for (let a of all.sort((x, y) => x.y - y.y)) {
    if (a.r) {
      g.globalAlpha = b.party.some((h) => dist(h, a) < 100 && h.y < a.y)
        ? 0.36
        : 1
      b.m.k === 5 ? pillar(a.x, a.y, p) : tree(a.x, a.y, p, a.r / 31)
      g.globalAlpha = 1
    } else {
      if (a.boss) a.name = a.royal ? b.m.land[2] : wardens[b.m.r][b.m.ch]
      person(a, now, a === b.p)
    }
  }
  for (let f of b.fx) {
    g.globalAlpha = limit(f.t * 4, 0, 1)
    if (f.to) line(f.x, f.y - 22, f.to.x, f.to.y - 23, f.color, 4)
    else if (f.label) label(f.label, f.x, f.y - 82 + f.t * 70, f.color, 16)
    else ring(f, f.r * (1 - f.t * 2), f.color, f.color + '33')
  }
  g.globalAlpha = 1
  const night = Math.max(0, -Math.cos(s.time / 65))
  g.fillStyle = 'rgba(14,19,78,' + night * 0.39 + ')'
  g.fillRect(0, 0, 1080, 760)
  for (let i = 0; i < 48; i++) {
    let x = (i * 317 + now * 13) % 1080,
      y = (i * 89 + Math.sin(i + now) * 9 + now * (b.m.r === 3 ? 42 : 4)) % 760
    rect(x, y, 3, 3, b.m.r === 3 ? 'white' : '#fff0a899')
  }
}
