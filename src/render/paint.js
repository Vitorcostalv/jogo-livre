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
  const swing = a.swing || 0,
    castGlow = a.cast || 0
  if (a.blink > 0) g.globalAlpha = 0.56
  if (castGlow > 0) {
    for (let j = 0; j < 8; j++) {
      const phi = j * 0.785 + castGlow * 6
      rect(Math.cos(phi) * 36, -22 + Math.sin(phi) * 32, 6, 6, cloth)
    }
  }
  if (a.root > 0) ring({ x: 0, y: -3 }, 24, '#8af4c2', '#74ebaa3b')
  g.translate(
    Math.sin(swing * 14) * 4,
    -Math.abs(walk) - Math.round(Math.sin(now * 3 + a.x * 0.02) * 1.2),
  )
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
  for (let i = 0; i < 5; i++)
    rect(
      -17 - i * 4,
      -32 + walk + Math.sin(now * 5 - i) * 2 + i * 0.45,
      6,
      5,
      cloth,
    )
  g.save()
  g.translate(15, -21)
  g.rotate(swing ? Math.sin(swing * 18) * 1.25 : -castGlow * 1.3)
  g.translate(-15, 21)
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
  if (swing && armed) {
    g.strokeStyle = cloth
    g.lineWidth = 4
    g.beginPath()
    g.arc(0, -23, 45, -1.8 + swing * 8, 0.2 + swing * 8)
    g.stroke()
  }
  g.restore()
  if (a.hp > 0 && !a.civil) {
    if (a.role !== undefined)
      label(
        tacticsBook[a.role][0] +
          (a.role === 1 && a.echo > 0 ? ' ' + Math.ceil(a.echo) : ''),
        a.x,
        Math.max(17, a.y - 71),
        '#e8d5ff',
        13,
      )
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
  if (stage3D.combat(canvas, b)) {
    followLens(b)
    return
  }
  followLens(b)
  if (!ground) cacheLand(b)
  g = canvas.getContext('2d')
  g.drawImage(ground, 0, 0)
  const p = palettes[b.m.r],
    now = b.elapsed
  weatherLayer(b, now)
  if (b.crossing && !b.plan && b.cart) {
    const n = b.nodes[b.done]
    const x = b.cart.x,
      y = b.cart.y
    if (n) {
      g.save()
      g.setLineDash([10, 10])
      g.lineDashOffset = -now * 30
      line(x, y, n.x, n.y, '#fff2a3', 3)
      g.restore()
    }
    g.save()
    g.translate(x, y)
    g.scale(0.56, 0.56)
    wagon(0, Math.sin(now * 9) * 2, now)
    g.restore()
    label('Caravana', x, y - 56, '#fff1a0', 13)
  }
  if (![3, 5].includes(b.type))
    b.nodes.forEach((n, i) => {
      let c = n.open
        ? '#87ffb9'
        : b.type === 4 && i !== b.done
          ? '#b4a99b'
          : '#ffe494'
      if (!n.open)
        for (let j = 0; j < 6; j++) {
          const a = j * 1.047 + now
          rect(n.x + Math.cos(a) * 59, n.y + Math.sin(a) * 59, 4, 4, c)
        }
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
  if (b.lock) {
    ring(b.lock, 33, '#fff9cb', '#ff5e2122')
    label('▼', b.lock.x, b.lock.y - 85 + 5 * Math.sin(now * 7), '#ffef82', 17)
  }
  for (let o of b.pulses) {
    ring(o, 214, '#f6edaa', '#9ef98a22')
    if (o.kind === 'star')
      line(
        o.x + o.delay * 210,
        o.y - o.delay * 550,
        o.x + o.delay * 210 + 19,
        o.y - o.delay * 550 - 42,
        '#fecc84',
        13,
      )
  }
  if (b.guard > 0) ring({ x: b.p.x, y: b.p.y - 21 }, 43, '#89fff8', '#60dbea55')
  ring(b.p, 23, '#76fff4', '#00cece21')
  for (const enemy of b.enemies) {
    if (enemy.shield) ring(enemy, 185, '#8abbef', '#489ef01c')
    if (enemy.protectedBy)
      line(
        enemy.x,
        enemy.y - 25,
        enemy.protectedBy.x,
        enemy.protectedBy.y - 25,
        '#a0dcff98',
        3,
      )
    if (enemy.role === 1 && enemy.echo > 0) {
      g.strokeStyle = '#e2b2ff'
      g.lineWidth = 4
      g.beginPath()
      g.arc(enemy.x, enemy.y - 18, 36, 0, Math.PI * 2 * (1 - enemy.echo / 4))
      g.stroke()
    }
  }
  let all = [...b.walls, ...b.party, ...b.enemies]
  for (let a of all.sort((x, y) => x.y - y.y)) {
    if (a.r) {
      g.globalAlpha = b.party.some((h) => dist(h, a) < 100 && h.y < a.y)
        ? 0.36
        : 1
      scenery(a, b.m, p, now)
      g.globalAlpha = 1
    } else {
      if (a.species !== undefined) {
        beastSprite(a, now)
        continue
      }
      if (a.boss) a.name = a.royal ? b.m.land[2] : wardens[b.m.r][b.m.ch]
      person(a, now, a === b.p)
    }
  }
  if (b.rune) drawRune(b)
  for (let f of b.fx) {
    g.globalAlpha = limit(f.t * 4, 0, 1)
    if (f.to) {
      const k = 1 - f.t / 0.18,
        x = f.x + (f.to.x - f.x) * k,
        y = f.y + (f.to.y - f.y) * k - 22
      line(x, y, x - (f.to.x - f.x) * 0.2, y - (f.to.y - f.y) * 0.2, f.color, 4)
      oval(x, y, 6, 6, '#fff6c8')
    } else if (f.label) label(f.label, f.x, f.y - 82 + f.t * 70, f.color, 16)
    else {
      ring(f, f.r * (1 - f.t * 2), f.color, f.color + '33')
      for (let j = 0; j < 9; j++) {
        const phi = j * 0.698 + f.t * 1.4
        rect(
          f.x + Math.cos(phi) * f.r * (1 - f.t),
          f.y + Math.sin(phi) * f.r * (1 - f.t),
          4,
          4,
          f.color,
        )
      }
    }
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

// Cada reino tem uma silhueta de obstáculo e fenômenos ambientais próprios.
function scenery(a, m, p, t) {
  const { x, y, r } = a
  if (m.k === 5) {
    pillar(x, y, p)
    for (let i = 0; i < 6; i++)
      oval(
        x + Math.sin(t * 8 + i) * 3,
        y - 115 - i * 4,
        11 - i,
        10 - i,
        i < 3 ? '#f77e32' : '#ffe88e',
      )
    return
  }
  let breeze = Math.sin(t * 1.9 + x) * 0.04
  g.save()
  g.translate(x, y)
  g.transform(1, 0, breeze, 1, 0, 0)
  if (m.r === 2) {
    rect(-25, -25, 50, 24, '#854130')
    rect(-17, -53, 32, 36, '#d38442')
    for (let i = 0; i < 4; i++) rect(-15 + i * 7, -59, 3, 41, '#ffbd66')
    rect(-18, -64, 36, 9, '#a65534')
    rect(-25, -69, 50, 7, '#ffbd67')
  } else if (m.r === 4) {
    rect(-7, -65, 14, 65, '#604271')
    for (let j = 0; j < 5; j++)
      rect(-14 - j * 6, -86 + j * 7, 28 + j * 12, 9, p[j % 2 ? 6 : 7])
    for (let j = 0; j < 6; j++)
      oval(-36 + j * 13, -51 + Math.sin(t * 2 + j) * 6, 3, 4, '#9cffe9')
  } else if (m.r === 1) {
    rect(-6, -79, 12, 76, '#624534')
    for (let i = -3; i <= 3; i++)
      for (let j = 0; j < 8; j++)
        rect(
          i * j * 2,
          -69 - j * 6 + j * j * 0.9 + Math.sin(t + j * 0.6) * 3,
          12,
          9,
          p[5 + (Math.abs(i) % 3)],
        )
  } else tree(0, 0, p, r / 31)
  g.restore()
}
function weatherLayer(b, t) {
  const r = b.m.r
  if (b.m.k === 5) {
    for (let j = 0; j < 7; j++) {
      let x = 110 + 148 * j
      g.fillStyle = '#fff4af13'
      g.beginPath()
      g.moveTo(x, 0)
      g.lineTo(x + 142, 440)
      g.lineTo(x + 205, 440)
      g.lineTo(x + 50, 0)
      g.fill()
    }
  } else if (r === 1) {
    for (let j = 0; j < 6; j++) {
      const y = 64 + j * 127
      for (let i = 0; i < 8; i++)
        rect(
          41 + ((i * 182 + t * 16) % 980),
          y + Math.sin(t + i) * 6,
          24,
          2,
          '#a4fff587',
        )
    }
  } else if (r === 3 || r === 2) {
    for (let i = 0; i < 155; i++) {
      const x = (i * 133 + t * (r === 3 ? 25 : 120)) % 1080,
        y = (i * 73 + t * (r === 3 ? 49 : 5)) % 760
      rect(x, y, r === 3 ? 4 : 19, 3, r === 3 ? '#f5faffad' : '#ecbb7766')
    }
  } else {
    for (let i = 0; i < 26; i++) {
      let x = (i * 387 + t * 20) % 1080,
        y = 10 + ((i * 157) % 719) + Math.sin(i + t) * 9
      oval(
        x,
        y,
        9,
        3,
        r === 4 ? '#db8bf47d' : r === 0 ? '#b0d46688' : '#ffdc84bd',
      )
    }
  }
}
function beastSprite(a, t) {
  const k = a.species,
    big = a.boss,
    shade = ['#306745', '#267694', '#ba4626', '#82b9d9', '#7640a0', '#cf6925'][
      k
    ],
    light = ['#a7ef83', '#50e5dc', '#ff9960', '#ebffff', '#f7acff', '#ffe775'][
      k
    ]
  g.save()
  g.translate(a.x, a.y)
  oval(0, 0, big ? 53 : 23, big ? 14 : 7, '#0a102855')
  if (a.blink > 0 || a.veil > 0) g.globalAlpha = 0.4
  g.scale((a.dir || 1) * (big ? 1.43 : 0.8), big ? 1.43 : 0.8)
  const u = Math.sin(t * 6)
  g.translate(0, -28 + (k === 3 || k === 4 ? u * 6 : Math.sin(t * 4) * 2))
  if (k === 1)
    for (let j = 0; j < 8; j++)
      oval(-j * 6, j * 3 + Math.sin(t * 7 + j) * 4, 14 - j, 12 - j, shade)
  if (k === 2) {
    for (let j = 0; j < 9; j++)
      oval(
        -21 - Math.sin(j / 3) * 17 + j * 2,
        -j * 6,
        7,
        7,
        j === 8 ? light : shade,
      )
  }
  for (let d of [-1, 1]) {
    if (k === 0) {
      line(10, d * 8 - 12, 9 + d * 21, -50 + u * 4, light, 4)
      line(10 + d * 16, -36, 11 + d * 28, -39, light, 3)
      line(10 + d * 11, -29, 13 + d * 10, -51, light, 3)
    }
    if (k === 2) {
      line(d * 8, 4, d * 28, -5 + u * 3, shade, 6)
      oval(d * 32, -8 + u * 3, 11, 10, light)
    }
    if (k === 3 || k === 4) {
      g.save()
      g.scale(d, 1)
      g.rotate(-0.41 + u * 0.46)
      for (let j = 0; j < 6; j++)
        rect(11 + j * 6, -17 - j * 2, 8, 33 - j * 3, j % 2 ? shade : light)
      oval(27, -8, 6, 8, '#31345b')
      g.restore()
    }
    if (k === 5)
      for (let j = 0; j < 6; j++)
        oval(
          d * Math.cos(j * 0.5) * 22,
          Math.sin(j * 0.5) * 21 - 14,
          12,
          12,
          j % 2 ? shade : light,
        )
    if (k !== 1) rect(d * 12 - 4, 8, 8, 18 + Math.round(d * u * 3), shade)
  }
  oval(0, 0, 22, 19, shade)
  rect(-11, -21, 31, 24, '#222637')
  rect(-8, -18, 27, 18, shade)
  for (let j = 0; j < 2; j++) {
    rect(-4 + 14 * j, -13, 6, 5, light)
    rect(-2 + 14 * j, -12, 2, 4, '#12152d')
  }
  rect(3, -5, 7, 4, '#ffcb82')
  if (a.phase === 2)
    for (let i = 0; i < 7; i++)
      rect(Math.cos(i * 0.9 + t) * 43, Math.sin(i * 0.9 + t) * 38, 4, 4, light)
  g.restore()
  if (!a.civil) {
    const y = Math.max(31, a.y - (big ? 124 : 76))
    bar(a.x, y, big ? 119 : 58, a.hp / a.max, '#ec6558')
    label(
      big ? gameHunts[k][0] : hunters[k][0],
      a.x,
      y - 9,
      light,
      big ? 16 : 12,
    )
  }
}

function drawRune(b) {
  const { i, x, y, start } = b.rune,
    u = (b.elapsed - start) / 0.75
  if (u >= 1) {
    b.rune = null
    return
  }
  const color = [
    '#99ffc9',
    '#74e7ff',
    '#ffad5c',
    '#caf6ff',
    '#ed9fff',
    '#fff2a0',
    '#ffca65',
  ][Math.min(6, Math.floor(i / 2))]
  const count = 5 + (i % 5)
  g.save()
  g.globalAlpha = 0.84 * (1 - u)
  g.translate(x, y - 12)
  g.rotate((i % 2 ? 1 : -1) * u * 1.8)
  const radius = 60 + 85 * Math.sqrt(u)
  g.strokeStyle = color
  g.lineWidth = 3
  g.beginPath()
  g.arc(0, 0, radius, 0, 2 * Math.PI)
  g.stroke()
  for (let k = 0; k < count; k++) {
    const a = (k * Math.PI * 2) / count,
      theta = a + (4 * Math.PI) / count
    const px = Math.cos(a) * radius,
      py = Math.sin(a) * radius
    line(px, py, Math.cos(theta) * radius, Math.sin(theta) * radius, color, 2)
    oval(px, py, 6, 6, '#fff9e6')
  }
  g.restore()
}
