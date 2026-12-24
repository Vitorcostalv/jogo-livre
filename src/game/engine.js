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
const available = (s, i) =>
  i >= 18
    ? !!s.fortune?.heroes.includes(i - 18)
    : i >= 9
      ? !!s.rescued?.includes(i)
      : s.n >= joins[i]
function recruit(s, i) {
  if (!available(s, i) || !cast[i] || s.orders?.some((o) => o[0] === i)) return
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
  let cost = quote(s, key)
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
  if (pendingCrown(s) && [0, 1].includes(i)) {
    if (s.tracks) s.reigns.push(crownIndex(s))
    s.choices.push(i)
    nextProvince(s)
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
  const m = mission(missionId(s))
  if (s.tracks) {
    if (s.post === posts - 1) s.lastPage = missionId(s)
    s.tracks[s.where]++
    turnWorld(s)
  }
  s.post++
  s.gold += (hasTitle(s, 3) ? 15 : 0) + 22 + m.r * 4 + (owns(s, 11) ? 30 : 0)
  if (s.fortune) s.fortune.tokens += s.post === posts ? 5 : 1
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
function battle(s, regionMission = missionId(s)) {
  const m = mission(regionMission),
    rand = rng(54321 + regionMission * 721 + s.post * 12347),
    type = currentTask(s, regionMission)
  const b = {
    m,
    rand,
    type,
    round: 1,
    guard: 0,
    guardCd: 0,
    artCd: 0,
    bookCd: 0,
    fury: 0,
    chain: 0,
    chainTime: 0,
    pulses: [],
    lock: null,
    maxWaves: s.n === 0 ? 3 : hasSiege(s, m) ? 9 : 6,
    plan: s.plan ?? 0,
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
          (id < 0 && owns(s, 0) ? 0.25 : id >= 0 && owns(s, 7) ? 0.18 : 0) +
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
  if (hasTitle(s, 0)) b.p.hp = b.p.max = Math.round(b.p.max * 1.1)
  if (hasTitle(s, 5)) for (const h of b.party) h.inv = 3
  if (owns(s, 9)) b.p.inv = 6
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
  if (b.hunt !== undefined) return huntWave(s, b)
  if (b.crossing) return huntWave(s, b, true)
  const last = b.wave === b.maxWaves,
    royal = missionId(s) % 36 === 35 && s.post === posts - 1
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
  if (s.n >= 2 && b.wave % 2 === 0) {
    const role = (b.m.ch + b.m.r + s.post + b.wave / 2) % 3
    const exemplar = b.enemies[1]
    const max = Math.round(power(s) * [435, 324, 382][role])
    const a = (s.post + b.wave * 0.3 + b.m.r) * 2.36
    const unit = {
      ...exemplar,
      x: 540 + 480 * Math.cos(a),
      y: 385 + 319 * Math.sin(a),
      role,
      kind: [2, 3, 1][role],
      hp: max,
      max,
      cd: 0.7,
      echo: 4,
      shield: role === 0,
    }
    move(b, unit, 0, 0, 0)
    b.enemies.push(unit)
  }
}
function flash(b, a, color, r = 20, label = '') {
  b.fx.push({ x: a.x, y: a.y, color, r, label, t: 0.42 })
}
function hit(b, a, value, color = '#ffebac') {
  if (a.inv > 0 || a.hp <= 0) return
  if (a.protectedBy?.hp > 0 && a.protectedBy.shield) value *= 0.62
  value = Math.max(1, Math.round(value))
  a.blink = 0.115
  a.hp = Math.max(0, a.hp - value)
  flash(b, a, color, 14, '−' + value)
}
function heal(b, a, v, revive = false) {
  if (a.hp <= 0 && !revive) return
  a.hp = Math.min(a.max, a.hp + v)
  flash(b, a, '#82ffc2', 24, '+' + Math.round(v))
}
function strike(s, b, a, ult) {
  a.cast = 0.4
  if (a === b.p) cue(b, 'ember')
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
  if (c === 0) a.inv = Math.max(a.inv, ult ? 5 : 2.5)
  if (c === 4)
    for (let h of b.party) heal(b, h, h.max * (ult ? 0.65 : 0.24), ult)
  if ([1, 2, 5, 7].includes(c) && t) center = { x: t.x, y: t.y }
  if (c === 3 && t) {
    toward(b, a, t, Math.min(300, dist(a, t)))
    a.inv = Math.max(a.inv, 1)
  }
  if (c === 8 && t) {
    toward(b, a, t, Math.min(210, dist(a, t)))
    a.inv = Math.max(a.inv, 1.4)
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
  e.swing = 0.23
  if (e.species !== undefined) return huntAttack(b, e, t)
  const k = e.kind,
    phase = e.phase,
    rad = [58, 52, 91, 85, 49, 55][k] || 95
  const mark = (x, y, r, time, scale = 1) =>
    b.zones.push({ x, y, r, t: time, total: time, scale, source: e })
  if (e.role === 2) {
    const angle = Math.atan2(t.y - e.y, t.x - e.x)
    for (let i = 1; i <= 8; i++)
      mark(
        e.x + i * 61 * Math.cos(angle),
        e.y + i * 61 * Math.sin(angle),
        39,
        1.15,
        1.4,
      )
    return
  }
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
  if (s.trails && p.hp > 0)
    for (let a of b.party) {
      if (a.id < 0 || a.hp <= 0 || a.pledge) continue
      const perk = s.trails[a.id]
      if (perk === 2 && p.hp < p.max * 0.4) {
        heal(b, p, p.max * 0.18)
        flash(b, a, '#aaffce', 60, cast[a.id][0] + ' • Amparo')
        a.pledge = true
      }
      if (
        perk === 3 &&
        b.fury <= 0 &&
        b.enemies.some((e) => e.boss && e.hp > 0)
      ) {
        b.fury = 4
        flash(b, a, '#ffbc67', 60, cast[a.id][0] + ' • Ímpeto')
        a.pledge = true
      }
    }
  tactics(s, b, input, dt)
  s.time += dt
  if (Math.floor(s.time / 90) !== Math.floor((s.time - dt) / 90))
    for (let r = 0; r < 6; r++) tickNature(s, r)
  b.fx = b.fx.filter((f) => (f.t -= dt) > 0)
  wildlife(s, b, dt)
  const cleared = () => [3, 5].includes(b.type) || b.done === 3
  if (
    b.wave === 3 * b.round &&
    b.wave < b.maxWaves &&
    !b.enemies.length &&
    cleared()
  ) {
    b.round++
    b.crossing = b.round === 2 && b.maxWaves === 9
    b.type = b.crossing
      ? b.plan
        ? 0
        : 4
      : b.m.type === 5
        ? 5
        : (b.m.type + 1 + (s.post % 4)) % 5
    b.done = 0
    b.nodes.reverse()
    for (let n of b.nodes) {
      n.hp = Math.ceil(100 * power(s))
      n.open = false
      n.charge = 0
    }
    for (let a of b.party) heal(b, a, a.max * 0.23, true)
    flash(b, p, '#fff0a9', 140, b.crossing ? planNames[b.plan] : 'Reforços!')
  }
  if (
    !b.enemies.length &&
    b.wave < b.maxWaves &&
    b.wave < b.round * 3 &&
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
    p.dash =
      2.6 -
      0.17 * s.skills[4] -
      (owns(s, 2) ? 0.55 : 0) -
      (s.charm === 1 ? 0.35 : 0) -
      (hasTitle(s, 2) ? 0.3 : 0)
    p.inv = Math.max(0.48, p.inv)
    for (let j = 0; j < 10; j++) {
      flash(b, p, '#afffff', 12)
      move(b, p, input.x || (!input.y ? p.dir : 0), input.y || 0, 14)
    }
  }
  move(b, p, input.x || 0, input.y || 0, dt * 194)
  if (input.h && p.pot <= 0 && s.herb && p.hp < p.max) {
    s.herb--
    p.pot = s.charm === 0 ? 4 : 6
    heal(b, p, p.max * (0.4 + 0.05 * s.skills[5] + (owns(s, 3) ? 0.22 : 0)))
  }
  const shield = b.enemies.find((e) => e.role === 0 && e.shield && e.hp > 0)
  if (shield && (shield.root > 0 || shield.hp < shield.max * 0.5))
    shield.shield = false
  for (let enemy of b.enemies) {
    if (shield?.shield && enemy !== shield && dist(shield, enemy) < 185)
      enemy.protectedBy = shield
    else if (enemy.protectedBy) enemy.protectedBy = null
    if (enemy.role !== 1 || enemy.echo <= 0 || enemy.hp <= 0) continue
    if (enemy.root > 0) {
      enemy.echo = 0
      flash(b, enemy, '#ffdb7c', 28, 'Interrompido')
      continue
    }
    enemy.echo -= dt
    if (enemy.echo <= 0) {
      let hp = enemy.max * 0.52
      b.enemies.push({
        ...enemy,
        x: limit(enemy.x + 70, 22, 1058),
        hp,
        max: hp,
        kind: 4,
        role: undefined,
        echo: 0,
        cd: 1,
        clone: true,
      })
      flash(b, enemy, '#d4acff', 110)
    }
  }
  const objects = b.type === 0 ? b.nodes.filter((n) => !n.open) : []
  for (let a of b.party) {
    if (a.hp <= 0) continue
    const main = a === p,
      c = classes[a.c]
    for (let key of ['cd', 'inv', 'dash', 'q', 'e', 'pot']) a[key] -= dt
    let t =
      b.lock?.hp > 0 && (main || s.stance === 2)
        ? b.lock
        : near(a, [...b.enemies, ...objects])
    if (!main) {
      let z = near(
        a,
        b.zones.map((o) => ({ ...o, hp: 1 })),
      )
      if (z && dist(a, z) < z.r + 10) toward(b, a, z, -dt * 136)
      else if (
        dist(a, p) > (s.stance === 1 ? 112 : s.stance === 2 ? 640 : 340) ||
        (!t && dist(a, p) > 82)
      )
        toward(b, a, p, dt * 187)
      else if (t && dist(a, t) > c[3] * 0.8) toward(b, a, t, dt * 143)
    }
    if (a.q <= 0 && (main ? input.q : t && dist(a, t) < Math.max(c[3], 147))) {
      strike(s, b, a, false)
      a.q = main ? 6 - 0.42 * s.skills[1] - (owns(s, 8) ? 1 : 0) : 11
    }
    if (main && input.e && a.e <= 0) {
      strike(s, b, a, true)
      a.e = 22 - s.skills[1] - (owns(s, 4) ? 4 : 0)
    }
    if (
      t &&
      dist(a, t) <
        c[3] +
          (main && owns(s, 6) ? 55 : 0) +
          (main && s.c === 8 ? s.skills[2] * 13 : 0) &&
      a.cd <= 0 &&
      (!main || input.attack)
    ) {
      a.swing = 0.23
      a.cd = c[4] * (main && b.fury > 0 ? 0.56 : 1)
      a.dir = Math.sign(t.x - a.x) || 1
      let dmg =
        c[4] *
        power(s) *
        (main
          ? 40 *
            (1 + 0.04 * s.gear + 0.07 * s.skills[0] + (owns(s, 1) ? 0.22 : 0))
          : 16 + s.stories[a.id] * 1.5)
      if (main && hasTitle(s, 1)) dmg *= 1.1
      if (b.rand() < 0.1) dmg *= 1.65
      if (main) {
        if (owns(s, 5)) p.hp = Math.min(p.max, p.hp + p.max * 0.012)
        b.chain++
        if (s.library) s.library.combo = Math.max(s.library.combo, b.chain)
        b.chainTime = 1.65
        if (b.chain % 4 === 0) {
          dmg *= 1.24
          flash(b, t, '#ffca61', 42)
        }
      }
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
    if (e.veil > 0) e.veil -= dt
    if (s.charm === 3 && e.root > 0) e.cd += dt * 0.6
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
        if (a === p && b.guard > 0) {
          cue(b, 'parry')
          if (s.library) s.library.parries++
          p.inv = 0.55
          b.guard = 0
          b.artCd = Math.max(0, b.artCd - 3)
          b.guardCd = 0.85
          if (s.charm === 4) heal(b, p, p.max * 0.08)
          flash(b, p, '#85ffff', 24, 'Aparo!')
          if (!z.natural) {
            hit(b, z.source, power(s) * 80)
            z.source.root = 1.3
            z.source.shield = false
          }
          continue
        }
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
    if (s.codex) {
      const id =
        e.species !== undefined
          ? (e.boss ? 15 : 9) + e.species
          : e.boss
            ? (e.royal ? 27 : 21) + b.m.r
            : e.role !== undefined
              ? 6 + e.role
              : e.kind
      s.codex[id]++
    }
    flash(b, e, '#ffc77d', 45)
    return false
  })
  if (b.crossing) advanceConvoy(b, dt)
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
      if (b.crossing && !b.plan && dist(b.cart, n) > 78) continue
      n.open = true
      if (b.crossing) securePassage(s, b, n)
      b.done++
      flash(b, n, '#81ffde', 78, '✓')
    }
  }
  if (s.charm === 5 && !b.revived) {
    let fallen = b.party.find((a) => a !== p && a.hp <= 0)
    if (fallen) {
      heal(b, fallen, fallen.max * 0.35, true)
      b.revived = true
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
    if (b.hunt !== undefined) rewardHunt(s, b)
    else {
      if (b.maxWaves === 9) {
        s.paths[b.m.r][b.plan]++
        if (b.plan) s.gold += 32
        else {
          s.fame[b.m.r]++
          s.herb += 2
        }
      }
      finish(s)
    }
  }
}

// Mantém a dificuldade vinculada ao número total de missões, mesmo fora de ordem.
const provinceSize = 36 * posts
const origins = [0, 3, 2, 1, 0, 4, 1, 4, 3]
function migrateWorld(s) {
  if (!s.tracks) {
    s.tracks = realms.map((_, i) =>
      limit(s.n * posts + s.post - i * provinceSize, 0, provinceSize),
    )
    s.where = Math.min(5, Math.floor(s.n / 36))
    s.reigns = s.choices.map((_, i) => i)
  }
  for (const key of ['bond', 'stories', 'dates', 'memories']) {
    if ([9, 18].includes(s[key].length))
      s[key].push(...Array(cast.length - s[key].length).fill(0))
  }
  s.lastPage ??= s.n - 1
  s.rescued ??= []
  s.outings ??= []
  s.orders ??= []
  s.alerts ??= []
  s.relics ??= []
  s.stance ??= 0
  s.style ??= 0
  s.fame ??= realms.map(() => 0)
  s.amulets ??= []
  s.charm ??= -1
  s.paths ??= realms.map(() => [0, 0])
  s.trails ??= cast.map(() => 0)
  s.trace ??= -1
  s.plan ??= 0
  initFortune(s)
  initLibrary(s)
  initNews(s)
  return s
}
function missionId(s) {
  return s.tracks
    ? s.where * 36 + Math.min(35, Math.floor(s.tracks[s.where] / posts))
    : Math.min(215, s.n)
}
function canTravel(s, i) {
  return (
    Number.isInteger(i) && i >= 0 && i < 6 && (i < 5 || s.reigns.length >= 5)
  )
}
function travel(s, i) {
  if (!canTravel(s, i) || s.tracks[i] >= provinceSize || pendingCrown(s))
    return false
  s.where = i
  s.post = s.tracks[i] % posts
  return true
}
function pendingCrown(s) {
  return s.tracks
    ? s.tracks.some((p, i) => p === provinceSize && !s.reigns.includes(i))
    : s.choices.length < Math.floor(s.n / 36)
}
function crownIndex(s) {
  return s.tracks
    ? s.tracks.findIndex((p, i) => p === provinceSize && !s.reigns.includes(i))
    : s.choices.length
}
function progressIn(s, r) {
  return Math.floor(s.tracks[r] / posts)
}
function nextProvince(s) {
  if (!s.tracks || s.n >= goal) return
  const i = s.tracks.findIndex((p, r) => p < provinceSize && canTravel(s, r))
  if (i >= 0) travel(s, i)
}
function dispatch(s, i, task) {
  if (
    !s.met.includes(i) ||
    s.team.includes(i) ||
    s.orders.some((e) => e[0] === i) ||
    task < 0 ||
    task > 2
  )
    return
  s.orders.push([i, task, 3])
}
function turnWorld(s) {
  advanceNews(s)
  if (!s.orders) return
  for (const order of s.orders) {
    if (--order[2] === 0) {
      const [i, k] = order

      if (k === 0) s.herb += 6
      if (k === 1) s.gold += 95
      if (k === 2) s.bond[i] += 2
      s.alerts.unshift([i, k])
      s.alerts = s.alerts.slice(0, 4)
    }
  }
  s.orders = s.orders.filter((a) => a[2] > 0)
}

function cue(b, key) {
  if (b.sound) b.sound(key)
}
function art(s, b) {
  if (s.fortune?.magic >= 0) return invoke(s, b)
  const p = b.p,
    c = s.c,
    mode = s.style || 0
  const t = b.lock?.hp > 0 ? b.lock : near(p, b.enemies)
  if (!t && [1, 2, 3, 7, 8].includes(c) && !(mode && [3, 8].includes(c)))
    return false
  const strength = power(s) * (1 + 0.04 * s.gear)
  const area = (center, r, fn) => {
    for (let e of b.enemies) if (e.hp > 0 && dist(center, e) < r) fn(e)
  }
  function hitArt(e, v) {
    hit(b, e, v * strength, classes[c][1])
    b.fx.push({
      x: p.x,
      y: p.y,
      to: { x: e.x, y: e.y },
      t: 0.18,
      color: classes[c][1],
    })
  }
  const push = (e) => {
    toward(b, e, p, -132)
    e.root = 2
    hitArt(e, 58)
  }
  const bloom = (target, count, kind) =>
    b.pulses.push({
      x: target.x,
      y: target.y,
      count,
      kind,
      delay: kind === 'star' ? 0.6 : 0,
    })
  switch (2 * c + mode) {
    case 0:
      for (let a of b.party) a.inv = Math.max(2, a.inv)
      break
    case 1:
      area(p, 215, (e) => {
        e.root = 3
        hitArt(e, 65)
      })
      break
    case 2:
      area(t, 180, (e) => {
        e.root = 3.5
        e.dot = 6
        hitArt(e, 30)
      })
      break
    case 3:
      for (let e of b.enemies
        .slice()
        .sort((a, d) => dist(p, a) - dist(p, d))
        .slice(0, 5))
        hitArt(e, 59)
      break
    case 4:
      bloom(t, 1, 'star')
      break
    case 5: {
      const x = p.x,
        y = p.y
      p.x = t.x
      p.y = t.y
      t.x = x
      t.y = y
      p.inv = Math.max(p.inv, 1.5)
      area(p, 190, (e) => {
        e.root = 3
        hitArt(e, 55)
      })
      break
    }
    case 6:
      toward(b, p, t, Math.max(0, dist(p, t) - 30))
      p.inv = Math.max(p.inv, 0.6)
      hitArt(t, t.hp / t.max < 0.42 ? 202 : 98)
      break
    case 7:
      p.inv = Math.max(p.inv, 2.1)
      p.dash = 0
      area(p, 240, (e) => {
        e.cd += 2
        e.root = 1.5
      })
      break
    case 8: {
      let a = b.party.slice().sort((a, d) => a.hp / a.max - d.hp / d.max)[0]
      heal(b, a, a.max * 0.46, true)
      break
    }
    case 9:
      bloom(p, 3, 'dawn')
      break
    case 10:
      area(p, 500, (e) => {
        e.root = 3.2
        hitArt(e, 49)
      })
      break
    case 11:
      bloom(p, 6, 'green')
      break
    case 12:
      area(p, 232, push)
      break
    case 13:
      b.fury = Math.max(b.fury, 6)
      break
    case 14:
      area(p, 275, (e) => {
        hitArt(e, 53)
        heal(b, p, p.max * 0.055)
      })
      break
    case 15:
      area(t, 252, (e) => {
        e.dot = 8
        e.root = 1.4
        hitArt(e, 38)
      })
      break
    case 16:
      toward(b, t, p, Math.max(0, dist(p, t) - 51))
      t.root = 3
      hitArt(t, 128)
      break
    case 17:
      for (let a of b.party) {
        a.inv = Math.max(a.inv, 1.2)
        area(a, 134, push)
      }
      break
  }
  p.cast = 0.4
  flash(b, p, classes[c][1], 162)
  cue(b, 'ember')
  return true
}
function tactics(s, b, input, dt) {
  const p = b.p
  b.guard -= dt
  b.guardCd -= dt
  b.fury -= dt
  b.artCd -= dt
  b.bookCd -= dt
  if (input.spell && s.library?.book >= 0 && b.bookCd <= 0) castVolume(s, b)
  b.chainTime -= dt
  if (b.chainTime <= 0) b.chain = 0
  if (input.guard && b.guardCd <= 0) {
    b.guard = s.charm === 2 ? 0.6 : 0.42
    b.guardCd = 2.4
    flash(b, p, '#76fafa', 55)
  }
  if (input.art && b.artCd <= 0 && art(s, b))
    b.artCd = 10 - (owns(s, 10) ? 2 : 0) - (s.relics?.length || 0) * 0.08
  if (b.lock && b.lock.hp <= 0) b.lock = null
  for (let a of [...b.party, ...b.enemies]) {
    a.swing = Math.max(0, (a.swing || 0) - dt)
    a.cast = Math.max(0, (a.cast || 0) - dt)
    a.blink = Math.max(0, (a.blink || 0) - dt)
  }
  for (let o of b.pulses) {
    o.delay -= dt
    if (o.delay > 0) continue
    const star = o.kind === 'star',
      green = o.kind === 'green'
    o.delay = 0.88
    o.count--
    flash(b, o, green ? '#67ffc8' : '#ffe399', 218)
    if (!green)
      for (let e of b.enemies)
        if (dist(e, o) < 218) hit(b, e, power(s) * (star ? 148 : 36), '#ffdb74')
    if (!star)
      for (let a of b.party) if (dist(a, o) < 218) heal(b, a, a.max * 0.08)
  }
  b.pulses = b.pulses.filter((o) => o.count > 0)
}

function initNews(s) {
  s.rumors ??= realms.map((_, r) => (r === 0 ? 7 : 0))
  s.edicts ??= realms.map(() => 0)
  s.caravan ??= 0
  s.cargo ??= -1
  s.shipped ??= []
  s.feed ??= []
  s.days ??= 0
}
function advanceNews(s) {
  if (!s.rumors) return
  s.days++
  for (let r = 0; r < 6; r++) {
    if (s.rumors[r] > 0 && !--s.rumors[r]) {
      s.feed.unshift([r, 0])
      s.edicts[r] = 0
      s.ecology[r][2] = Math.max(1, s.ecology[r][2] - 4)
    }
  }
  if (s.days % 3 === 0) {
    s.caravan = (s.caravan + 1) % (s.reigns.length >= 5 ? 6 : 5)
    if (!s.rumors[s.caravan]) s.rumors[s.caravan] = 8
  }
  s.feed = s.feed.slice(0, 6)
}
function respond(s, r, what) {
  if (!s.rumors[r] || !canTravel(s, r) || ![1, 2].includes(what)) return
  if (what === 1) {
    if (s.herb < 2) return
    s.herb -= 2
    s.fame[r] += 3
    s.ecology[r][2] = Math.min(38, s.ecology[r][2] + 7)
    s.feast = Math.max(s.feast, 3)
  } else {
    s.gold += 65
    s.fame[r]++
    s.ecology[r][2] = Math.max(1, s.ecology[r][2] - 3)
  }
  s.edicts[r] = what
  s.rumors[r] = 0
  s.feed.unshift([r, what])
  s.feed = s.feed.slice(0, 6)
}
const destination = (r) => (r === 5 ? 1 : (r + 1) % 5)
function deliver(s, r) {
  if (s.cargo >= 0 && destination(s.cargo) === r) {
    s.shipped.push(s.cargo)
    s.cargo = -1
    s.herb += 5
    s.gold += 150
    s.fame[r] += 2
    return true
  }
  if (s.cargo < 0 && !s.shipped.includes(r)) {
    s.cargo = r
    return true
  }
  return false
}
function discount(s) {
  return s.tracks
    ? Math.min(20, s.fame[s.where] + (s.where === s.caravan ? 8 : 0))
    : 0
}
function quote(s, key) {
  return key === 'house'
    ? price
    : Math.ceil(
        (key === 'herb' ? 15 : (s[key] + 1) * 55) * (1 - discount(s) / 100),
      )
}

// O piloto usa os mesmos comandos da interface. Nunca escolhe rotas, gasta pontos
// ou consome ervas. Um comando manual de movimento tem prioridade.
function assist(s, b, input) {
  if (!b.pilot) return
  const p = b.p
  const t = b.lock?.hp > 0 ? b.lock : near(p, b.enemies)
  const node = ![3, 5].includes(b.type) && b.nodes.find((n) => !n.open)
  const reach = classes[s.c][3] * 0.78
  const target = t && (dist(p, t) > reach + 50 || b.lock === t) ? t : node || t
  let x = 0,
    y = 0
  if (target && dist(p, target) > (target === node ? 36 : reach)) {
    x = target.x - p.x
    y = target.y - p.y
  }
  const threat = b.zones
    .filter((z) => dist(p, z) < z.r + 9)
    .sort((a, c) => a.t - c.t)[0]
  if (threat) {
    if (b.guardCd <= 0 && threat.t < 0.32) input.guard = true
    else if (b.guard <= 0) {
      x = p.x - threat.x || 42
      y = p.y - threat.y || 42
      if (threat.t < 0.37) input.dash = true
    }
  }
  if ((x || y) && !input.x && !input.y) {
    let a = Math.atan2(y, x) + Math.sin(b.elapsed * 2) * 0.66
    input.x = Math.cos(a)
    input.y = Math.sin(a)
  }
  if (t || node) input.attack = true
  if (t && dist(p, t) < Math.max(170, reach + 70)) {
    input.e = true
    input.q = true
    input.art = true
    const book = s.library?.book
    if (book >= 0)
      input.spell = [0, 10, 16].includes(book)
        ? b.party.some((a) => a.hp < a.max * 0.67)
        : book === 12
          ? b.artCd > 1 || p.e > 1
          : true
  }
}

const planNames = ['Conduzir a caravana', 'Sabotar os faróis']
function hasSiege(s, m) {
  return s.n > 0 && (s.post === 5 || (s.post === 2 && m.k % 2 === 1))
}
// O carro segue a luz do herói. A equipe precisa alcançar cada abrigo.
function advanceConvoy(b, dt) {
  if (b.plan) return
  const a = (b.cart ??= { x: 540, y: 380 })
  const d = dist(a, b.p)
  if (d > 9) {
    const speed = b.enemies.some((e) => dist(e, a) < 88) ? 96 : 170
    const n = Math.min(d, speed * dt) / d
    a.x += (b.p.x - a.x) * n
    a.y += (b.p.y - a.y) * n
  }
}
function securePassage(s, b, n) {
  if (!b.plan) {
    for (let a of b.party) heal(b, a, a.max * 0.14)
    flash(b, n, '#94ffd5', 114, 'Abrigo seguro')
  } else {
    for (let e of b.enemies) {
      if (dist(n, e) < 340) {
        hit(b, e, 120 * power(s))
        e.root = 2.5
      }
    }
    flash(b, n, '#ff9966', 340, 'Apagão')
  }
}

function currentTask(s, id = missionId(s)) {
  return id === 0 ? [0, 1, 3, 2, 4, 5][s.post] : mission(id).type
}
