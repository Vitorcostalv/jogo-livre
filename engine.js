const limit = (v, a, b) => Math.min(b, Math.max(a, v)),
  dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
function rng(s) {
  return () => (s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296
}
const near = (a, list) =>
  list.reduce(
    (b, e) => (e.hp > 0 && (!b || dist(a, e) < dist(a, b)) ? e : b),
    null,
  )
const goal = 216,
  posts = 6,
  price = 680
function start(c, name) {
  return {
    version: 1,
    c,
    name,
    n: 0,
    post: 0,
    level: 1,
    xp: 0,
    gold: 60,
    herb: 3,
    time: 0,
    team: [],
    met: [],
    bond: cast.map(() => 0),
    stories: cast.map(() => 0),
    dates: cast.map(() => 0),
    spouse: -1,
    house: false,
    gear: 0,
    armor: 0,
    memories: cast.map(() => 0),
    evenings: 0,
    skills: [0, 0, 0, 0, 0, 0],
    choices: [],
    ecology: realms.map(() => [18, 6, 22]),
    feast: 0,
    kills: 0,
  }
}
const power = (s) => 1 + s.n * 0.045
const joins = [0, 0, 1, 8, 36, 54, 72, 108, 144]
const available = (s, i) => s.n >= joins[i]
function recruit(s, i) {
  if (!available(s, i) || !cast[i]) return
  if (!s.met.includes(i)) s.met.push(i)
  if (s.team.includes(i)) s.team.splice(s.team.indexOf(i), 1)
  else if (s.team.length < 3) s.team.push(i)
}
function story(s, i) {
  const phase = s.stories[i]
  if (!s.met.includes(i) || phase >= 3 || s.bond[i] < [0, 3, 8][phase])
    return false
  s.stories[i]++
  if (phase === 2) s.gold += 120
  return true
}
function dateCost(s, i) {
  return [2, 5, 9][s.dates[i]]
}
function dateWith(s, i) {
  if (
    !cast[i][2] ||
    s.spouse >= 0 ||
    s.stories[i] !== 3 ||
    s.dates[i] >= 3 ||
    s.herb < dateCost(s, i) ||
    s.bond[i] < 8 + 4 * s.dates[i]
  )
    return false
  s.herb -= dateCost(s, i)
  s.dates[i]++
  return true
}
function marry(s, i) {
  if (s.spouse < 0 && s.dates[i] === 3 && s.house) {
    s.spouse = i
    return true
  }
}
function buy(s, key) {
  let cost = key === 'house' ? price : key === 'herb' ? 15 : (s[key] + 1) * 55
  if (
    s.gold < cost ||
    (key === 'house' && s.house) ||
    (['gear', 'armor'].includes(key) && s[key] >= 20)
  )
    return
  s.gold -= cost
  if (key === 'house') s.house = true
  else s[key]++
}
function spend(s, i) {
  const v = s.skills
  if (
    v.reduce((a, b) => a + b, 0) >= s.level - 1 ||
    v[i] >= 5 ||
    (i % 3 && v[i - 1] < 2)
  )
    return
  v[i]++
}
function choose(s, i) {
  if (
    s.n > 0 &&
    s.n % 36 === 0 &&
    s.choices.length === s.n / 36 - 1 &&
    [0, 1].includes(i)
  ) {
    s.choices.push(i)
    if (i) s.herb += 12
    else s.gold += 250
  }
}
function tickNature(s, r) {
  let [prey, wolves, plants] = s.ecology[r]
  const food = Math.min(plants, Math.ceil(prey / 6))
  plants = limit(plants + 5 - food, 1, 38)
  prey = limit(
    prey + Math.floor(food * 0.9) + 1 - Math.ceil(wolves * 0.55),
    2,
    34,
  )
  wolves = limit(wolves + (prey > 17 ? 1 : prey < 11 ? -1 : 0), 1, 14)
  s.ecology[r] = [prey, wolves, plants]
}
function finish(s) {
  const m = mission(s.n)
  s.post++
  s.gold += 22 + m.r * 4
  s.xp += 45
  if (s.post === posts) {
    s.post = 0
    s.n++
    s.gold += 85
    s.xp += 100
  }
  while (s.xp >= 80 + s.level * 30) {
    s.xp -= 80 + s.level * 30
    s.level++
  }
  for (const i of s.team) s.bond[i]++
  if (s.feast) s.feast--
  tickNature(s, m.r)
}
function battle(s) {
  const m = mission(s.n),
    rand = rng(54321 + s.n * 721 + s.post * 12347),
    type = m.type
  const b = {
    m,
    rand,
    type,
    round: 1,
    maxWaves: s.n === 0 ? 3 : 6,
    weather: 5,
    elapsed: 0,
    wave: 0,
    delay: 1,
    party: [],
    enemies: [],
    zones: [],
    fx: [],
    walls: [],
    plants: [],
    animals: [],
    done: 0,
    target: 3,
    end: '',
    next: 0,
  }
  const point = (x, y) => ({ x, y })
  const hero = (id, c, x, y) => {
    const max = Math.round(
      classes[c][2] *
        (1 +
          0.035 * s.n +
          0.04 * s.armor +
          0.06 * s.skills[3] +
          (s.feast ? 0.18 : 0)) *
        (id < 0 ? 1 : 0.84 + s.stories[id] * 0.09),
    )
    return {
      id,
      c,
      max,
      hp: max,
      x,
      y,
      cd: 0,
      inv: 0,
      dash: 0,
      q: 0,
      e: 0,
      pot: 0,
      dir: 1,
      walk: 0,
    }
  }
  b.party.push(hero(-1, s.c, 540, 495))
  s.team.forEach((i, k) => b.party.push(hero(i, cast[i][1], 465 + k * 75, 560)))
  b.p = b.party[0]
  const angle = rand() * 6.28
  b.nodes = Array.from({ length: 3 }, (_, i) => ({
    ...point(
      540 + Math.cos(angle + i * 2.094) * 315,
      385 + Math.sin(angle + i * 2.094) * 230,
    ),
    hp: Math.ceil(100 * power(s)),
    charge: 0,
    open: false,
  }))
  for (let i = 0; i < 16; i++) {
    const o = {
      x: 80 + rand() * 920,
      y: 80 + rand() * 600,
      r: 23 + rand() * 17,
    }
    if (
      [...b.nodes, ...b.party, ...b.walls, point(540, 380)].every(
        (a) => dist(o, a) > 125,
      )
    )
      b.walls.push(o)
  }
  function vacant() {
    for (let i = 0; i < 100; i++) {
      let a = point(40 + rand() * 1000, 40 + rand() * 680)
      if (b.walls.every((w) => dist(a, w) > w.r + 18)) return a
    }
    return point(540, 390)
  }
  const [prey, wolves, plants] = s.ecology[m.r]
  for (let i = 0; i < Math.ceil(plants / 5); i++) b.plants.push(vacant())
  for (let i = 0; i < Math.ceil(prey / 5) + Math.ceil(wolves / 4); i++)
    b.animals.push({
      ...vacant(),
      wolf: i < Math.ceil(wolves / 4),
      hp: 1,
      angle: rand() * 6.28,
    })
  return b
}
function move(b, a, x, y, d) {
  const len = Math.hypot(x, y) || 1
  a.x += (d * x) / len
  a.y += (d * y) / len
  if (x) a.dir = Math.sign(x)
  if (d && x * x + y * y) a.walk = b.elapsed
  for (const w of b.walls) {
    const r = dist(a, w) || 0.01
    if (r < w.r + 12) {
      a.x += ((a.x - w.x) * (w.r + 12 - r)) / r
      a.y += ((a.y - w.y) * (w.r + 12 - r)) / r
    }
  }
  a.x = limit(a.x, 22, 1058)
  a.y = limit(a.y, 30, 742)
}
function toward(b, a, t, d) {
  move(b, a, t.x - a.x, t.y - a.y, d)
}
function spawn(s, b) {
  b.wave++
  const last = b.wave === b.maxWaves,
    royal = s.n % 36 === 35 && s.post === posts - 1
  const count =
    (s.n === 0 && s.post === 0 ? 2 : 4 + Math.min(2, Math.floor(s.n / 12))) +
    (b.type === 3 ? 2 : 0)
  for (let i = 0; i < count; i++) {
    const boss =
      i === 0 &&
      ((last && (b.m.type === 5 || s.post === posts - 1)) ||
        (b.wave === 3 && s.n > 0 && s.post % 2 === 1))
    const veteran = !boss && i === count - 1 && s.n > 0
    const kind = boss
      ? 6 + b.m.r
      : Math.floor(b.rand() * Math.min(6, 3 + Math.floor((s.post + s.n) / 2)))
    const a = b.rand() * 6.28
    const max = Math.round(
      (boss
        ? royal && last
          ? 1850
          : 580
        : [90, 65, 155, 78, 75, 66][kind] * (veteran ? 1.85 : 1)) *
        power(s) *
        (s.n === 0 ? 0.72 : 1.87 + Math.min(0.51, s.n * 0.015)),
    )
    const e = {
      x: 540 + 485 * Math.cos(a),
      y: 385 + 315 * Math.sin(a),
      kind,
      boss,
      veteran,
      trait: (b.m.ch + s.post + b.m.r) % 6,
      royal: boss && last && royal,
      max,
      hp: max,
      cd: 1,
      root: 0,
      dot: 0,
      phase: 1,
      dir: 1,
      walk: 0,
    }
    move(b, e, 0, 0, 0)
    b.enemies.push(e)
  }
}
function flash(b, a, color, r = 20, label = '') {
  b.fx.push({ x: a.x, y: a.y, color, r, label, t: 0.42 })
}
function hit(b, a, value, color = '#ffebac') {
  if (a.inv > 0 || a.hp <= 0) return
  value = Math.max(1, Math.round(value))
  a.hp = Math.max(0, a.hp - value)
  flash(b, a, color, 14, '−' + value)
}
function heal(b, a, v, revive = false) {
  if (a.hp <= 0 && !revive) return
  a.hp = Math.min(a.max, a.hp + v)
  flash(b, a, '#82ffc2', 24, '+' + Math.round(v))
}
function strike(s, b, a, ult) {
  const c = a.c,
    p = b.p,
    main = a === p,
    mult = ult ? 2.25 : 1
  const d =
    power(s) *
    (main ? 1 + 0.045 * s.gear + 0.07 * s.skills[0] : 0.62) *
    mult *
    (1 + 0.06 * s.skills[2])
  let t = near(a, b.enemies),
    center = a,
    r = ult ? 280 : 175
  if (c === 0) a.inv = ult ? 5 : 2.5
  if (c === 4)
    for (let h of b.party) heal(b, h, h.max * (ult ? 0.65 : 0.24), ult)
  if ([1, 2, 5, 7].includes(c) && t) center = { x: t.x, y: t.y }
  if (c === 3 && t) {
    toward(b, a, t, Math.min(300, dist(a, t)))
    a.inv = 1
  }
  if (c === 8 && t) {
    toward(b, a, t, Math.min(210, dist(a, t)))
    a.inv = 1.4
  }
  flash(b, center, classes[c][1], r)
  for (let e of b.enemies) {
    if (dist(center, e) > r) continue
    if (c === 2) toward(b, e, center, dist(e, center) * 0.85)
    if (c === 5 || c === 7) {
      e.dot = 5
      e.root = c === 5 ? 3 : 1
    }
    if (c === 6 || c === 7) heal(b, a, a.max * 0.05)
    if (c === 8) toward(b, e, a, -125)
    const count = c === 1 ? 3 : c === 3 ? 4 : 1
    for (let j = 0; j < count; j++)
      hit(b, e, d * [46, 24, 65, 25, 32, 37, 58, 44, 62][c], classes[c][1])
  }
}
function danger(b, e, t) {
  const k = e.kind,
    phase = e.phase,
    rad = [58, 52, 91, 85, 49, 55][k] || 95
  const mark = (x, y, r, time, scale = 1) =>
    b.zones.push({ x, y, r, t: time, total: time, scale, source: e })
  mark(t.x, t.y, rad, k === 4 ? 0.48 : 0.98, k === 2 ? 1.5 : 1)
  if (e.veteran) {
    const rotation = b.elapsed
    for (let j = 0; j < 3; j++)
      mark(
        t.x + Math.cos(rotation + j * 2.094) * 114,
        t.y + Math.sin(rotation + j * 2.094) * 114,
        50,
        1.4,
        0.75,
      )
  }
  if (k === 3) mark(t.x + 90, t.y, 60, 1.4)
  if (!e.boss) return
  if (e.trait === 0)
    for (let f of b.enemies) if (f !== e && f.hp > 0) heal(b, f, e.max * 0.025)
  if (e.trait === 4) for (let h of b.party) toward(b, h, e, 65)
  const pattern = k - 6
  if (pattern === 0 || phase === 2)
    for (let i = 0; i < 5; i++)
      mark(
        e.x + Math.cos(i * 1.257 + b.elapsed) * 128,
        e.y + Math.sin(i * 1.257 + b.elapsed) * 128,
        69,
        1.4,
      )
  if (pattern === 1 || pattern === 5)
    for (let i = -3; i <= 3; i++) mark(t.x + i * 102, t.y, 56, 1.2)
  if (pattern === 2 || pattern === 5)
    for (let i = -3; i <= 3; i++) mark(t.x, t.y + i * 102, 57, 1.5)
  if (pattern === 3) for (let a of b.party) mark(a.x, a.y, 115, 1.65)
  if (pattern === 4)
    for (let j = 0; j < 9; j++) mark(b.rand() * 1080, b.rand() * 760, 105, 1.6)
}
function wildlife(s, b, dt) {
  const eco = s.ecology[b.m.r]
  for (const a of b.animals) {
    if (!a.hp) continue
    const t = near(
      a,
      b.animals.filter((o) => o.wolf !== a.wolf),
    )
    if (t && dist(a, t) < (a.wolf ? 220 : 155)) {
      toward(b, a, t, dt * (a.wolf ? 64 : -51))
      if (a.wolf && dist(a, t) < 18) {
        t.hp = 0
        eco[0] = Math.max(2, eco[0] - 1)
        flash(b, t, '#fff', 12)
      }
    } else {
      a.angle += (b.rand() - 0.5) * 0.2
      move(b, a, Math.cos(a.angle), Math.sin(a.angle), dt * 23)
      if (a.x <= 23 || a.x >= 1057 || a.y <= 31 || a.y >= 741) a.angle += 2
    }
  }
  b.plants = b.plants.filter((a) => {
    if (dist(a, b.p) > 32) return true
    if (s.c === 5 && s.skills[2])
      for (let h of b.party) heal(b, h, h.max * 0.03 * s.skills[2])
    s.herb++
    eco[2] = Math.max(1, eco[2] - 1)
    flash(b, a, '#95ffd9', 25, '+1 erva')
    return false
  })
}
function step(s, b, input, dt) {
  if (b.end) return
  const p = b.p
  b.elapsed += dt
  s.time += dt
  if (Math.floor(s.time / 90) !== Math.floor((s.time - dt) / 90))
    for (let r = 0; r < 6; r++) tickNature(s, r)
  b.fx = b.fx.filter((f) => (f.t -= dt) > 0)
  wildlife(s, b, dt)
  const cleared = () => [3, 5].includes(b.type) || b.done === 3
  if (
    b.wave === 3 &&
    b.maxWaves > 3 &&
    !b.enemies.length &&
    b.round === 1 &&
    cleared()
  ) {
    b.round = 2
    b.type = b.m.type === 5 ? 5 : (b.m.type + 1 + (s.post % 4)) % 5
    b.done = 0
    b.nodes.reverse()
    for (let n of b.nodes) {
      n.hp = Math.ceil(100 * power(s))
      n.open = false
      n.charge = 0
    }
    for (let a of b.party) heal(b, a, a.max * 0.23, true)
    flash(b, p, '#fff0a9', 140, 'Reforços!')
  }
  if (
    !b.enemies.length &&
    b.wave < b.maxWaves &&
    (b.wave !== 3 || b.round === 2) &&
    (b.delay -= dt) <= 0
  ) {
    spawn(s, b)
    b.delay = 1.15
  }
  if (b.enemies.length && s.n > 0 && (b.weather -= dt) <= 0) {
    b.weather = 6
    const mark = (x, y, r = 68) =>
      b.zones.push({
        x,
        y,
        r,
        t: 1.55,
        total: 1.55,
        scale: 0.85,
        source: { hp: 1 },
        natural: true,
      })
    switch (b.m.r) {
      case 0:
        if (Math.cos(s.time / 65) < 0) mark(p.x, p.y, 90)
        break
      case 1:
        for (let j = 0; j < 10; j++) mark(50 + 108 * j, p.y)
        break
      case 2:
        for (let j = 0; j < 3; j++)
          mark(p.x + b.rand() * 200 - 100, p.y + b.rand() * 200 - 100, 81)
        break
      case 3:
        for (let h of b.party) mark(h.x, h.y, 94)
        break
      case 4:
        for (let j = -2; j <= 2; j++) {
          mark(p.x + j * 115, p.y)
          mark(p.x, p.y + j * 115)
        }
        break
      case 5:
        for (let j = -5; j <= 5; j++) {
          mark(540 + j * 94, 385 + j * 60)
          mark(540 + j * 94, 385 - j * 60)
        }
        break
    }
  }
  if (input.dash && p.dash <= 0) {
    if (s.c === 3 && s.skills[2]) heal(b, p, p.max * 0.025 * s.skills[2])
    p.dash = 2.6 - 0.17 * s.skills[4]
    p.inv = Math.max(0.48, p.inv)
    for (let j = 0; j < 10; j++) {
      flash(b, p, '#afffff', 12)
      move(b, p, input.x || (!input.y ? p.dir : 0), input.y || 0, 14)
    }
  }
  move(b, p, input.x || 0, input.y || 0, dt * 194)
  if (input.h && p.pot <= 0 && s.herb && p.hp < p.max) {
    s.herb--
    p.pot = 6
    heal(b, p, p.max * (0.4 + 0.05 * s.skills[5]))
  }
  const objects = b.type === 0 ? b.nodes.filter((n) => !n.open) : []
  for (let a of b.party) {
    if (a.hp <= 0) continue
    const main = a === p,
      c = classes[a.c]
    for (let key of ['cd', 'inv', 'dash', 'q', 'e', 'pot']) a[key] -= dt
    let t = near(a, [...b.enemies, ...objects])
    if (!main) {
      let z = near(
        a,
        b.zones.map((o) => ({ ...o, hp: 1 })),
      )
      if (z && dist(a, z) < z.r + 10) toward(b, a, z, -dt * 136)
      else if (dist(a, p) > 340 || (!t && dist(a, p) > 82))
        toward(b, a, p, dt * 187)
      else if (t && dist(a, t) > c[3] * 0.8) toward(b, a, t, dt * 143)
    }
    if (a.q <= 0 && (main ? input.q : t && dist(a, t) < Math.max(c[3], 147))) {
      strike(s, b, a, false)
      a.q = main ? 6 - 0.42 * s.skills[1] : 11
    }
    if (main && input.e && a.e <= 0) {
      strike(s, b, a, true)
      a.e = 22 - s.skills[1]
    }
    if (
      t &&
      dist(a, t) < c[3] + (main && s.c === 8 ? s.skills[2] * 13 : 0) &&
      a.cd <= 0 &&
      (!main || input.attack)
    ) {
      a.cd = c[4]
      a.dir = Math.sign(t.x - a.x) || 1
      let dmg =
        c[4] *
        power(s) *
        (main
          ? 40 * (1 + 0.04 * s.gear + 0.07 * s.skills[0])
          : 16 + s.stories[a.id] * 1.5)
      if (b.rand() < 0.1) dmg *= 1.65
      if (main && s.skills[2]) {
        const rank = s.skills[2]
        if (s.c === 1 && b.rand() < rank * 0.07) t.root = 1.1
        if (s.c === 2) {
          const other = near(
            t,
            b.enemies.filter((o) => o !== t),
          )
          if (other && dist(t, other) < 185)
            hit(b, other, dmg * 0.12 * rank, c[1])
        }
        if (s.c === 6 && p.hp < p.max / 2) dmg *= 1 + rank * 0.15
        if (s.c === 7) p.hp = Math.min(p.max, p.hp + p.max * 0.005 * rank)
      }
      hit(b, t, dmg, c[1])
      b.fx.push({
        x: a.x,
        y: a.y,
        to: { x: t.x, y: t.y },
        t: 0.18,
        color: c[1],
      })
    }
  }
  for (let e of b.enemies) {
    if (e.hp <= 0) continue
    e.cd -= dt
    e.root -= dt
    if (e.dot > 0) {
      e.dot -= dt
      e.hp -= dt * power(s) * 11
    }
    if (e.boss && e.hp < e.max / 2 && e.phase === 1) {
      e.phase = 2
      if (e.trait === 1)
        for (let side of [-1, 1])
          b.enemies.push({
            ...e,
            x: limit(e.x + side * 45, 30, 1050),
            kind: 4,
            boss: false,
            royal: false,
            hp: 100 * power(s),
            max: 100 * power(s),
            cd: 1,
          })
      if (e.trait === 3) {
        e.x = 1080 - e.x
        e.y = 760 - e.y
      }
      flash(b, e, '#ff816f', 170, 'Fúria')
    }
    const t = near(e, b.party)
    if (!t) break
    const range = [45, 235, 65, 210, 45, 185][e.kind] || 128
    if (dist(e, t) > range && e.root <= 0) {
      const speed = [75, 64, 47, 55, 122, 61][e.kind] || 76
      // Desvia pelas laterais quando o caminho direto está bloqueado.
      let before = dist(e, t)
      toward(b, e, t, dt * speed)
      if (before - dist(e, t) < dt * speed * 0.2)
        move(b, e, t.y - e.y, e.x - t.x, dt * speed)
    } else if (e.cd <= 0 && e.root <= 0) {
      if (e.kind === 5) {
        let ally = b.enemies.find(
          (o) => o.hp > 0 && o.hp < o.max * 0.7 && dist(o, e) < 220,
        )
        if (ally) heal(b, ally, power(s) * 15)
      }
      danger(b, e, t)
      e.cd = (e.boss ? 2.75 : 2.1) / Math.sqrt(e.phase)
    }
    for (let f of b.enemies)
      if (f !== e && dist(e, f) < 31) toward(b, e, f, -dt * 26)
  }
  b.zones = b.zones.filter((z) => {
    if (z.source.hp <= 0) return false
    if ((z.t -= dt) > 0) return true
    flash(b, z, '#ff6749', z.r)
    for (let a of b.party)
      if (dist(z, a) < z.r && a.inv <= 0) {
        if (a === p && s.c === 0 && s.skills[2] && !z.natural)
          hit(b, z.source, 6 * power(s) * s.skills[2])
        hit(
          b,
          a,
          (z.source.boss ? 23 : 12) *
            z.scale *
            (1 + s.n * 0.035) *
            (s.n === 0 ? 0.65 : 1),
          '#ff896d',
        )
        a.inv = 0.35
      }
    return false
  })
  b.enemies = b.enemies.filter((e) => {
    if (e.hp > 0) return true
    if (e.boss && e.trait === 5 && !e.reborn) {
      e.reborn = true
      e.hp = e.max * 0.32
      flash(b, e, '#ffd772', 80, 'Renascimento')
      return true
    }
    if (e.boss && e.trait === 2) {
      // A explosão persiste mesmo quando o comandante foi o último a cair.
      b.zones.push({
        x: e.x,
        y: e.y,
        r: 150,
        t: 1.3,
        total: 1.3,
        scale: 2.2,
        source: { hp: 1 },
        natural: true,
        death: true,
      })
    }
    if (s.c === 4 && s.skills[2])
      for (let a of b.party)
        if (a.hp > 0) a.hp = Math.min(a.max, a.hp + a.max * 0.009 * s.skills[2])
    s.kills++
    flash(b, e, '#ffc77d', 45)
    return false
  })
  for (const [i, n] of b.nodes.entries()) {
    if (n.open || b.type === 3 || b.type === 5) continue
    let close = dist(n, p) < 61
    if (b.type === 2 && close && !b.enemies.some((e) => dist(e, n) < 65))
      n.charge += dt
    if (
      b.type === 0
        ? n.hp <= 0
        : b.type === 2
          ? n.charge >= 5
          : close && (b.type === 1 || b.done === i)
    ) {
      n.open = true
      b.done++
      flash(b, n, '#81ffde', 78, '✓')
    }
  }
  if (p.hp <= 0) b.end = 'lost'
  else if (
    !b.enemies.length &&
    b.wave === b.maxWaves &&
    cleared() &&
    !b.zones.some((z) => z.death)
  ) {
    b.end = 'won'
    finish(s)
  }
}
