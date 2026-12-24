const fs = require('node:fs'),
  assert = require('node:assert/strict')
const code = ['src/content/lore.js', 'src/game/grimoires.js', 'src/game/engine.js', 'src/game/fortune.js', 'src/game/hunts.js']
  .map((x) => fs.readFileSync(x, 'utf8'))
  .join('\n')
Function(
  'assert',
  'full',
  'config',
  code + '\n(' + suite.toString() + ')()',
)(assert, process.argv.includes('--full'), process.env)
function suite() {
  let s = start(1, 'Teste')
  assert.equal(classes.length, 9)
  for (let i = 0; i < 9; i++) {
    let a = start(i, 'Hero'),
      b = battle(a)
    spawn(a, b)
    b.enemies[0].x = b.p.x + 30
    b.enemies[0].y = b.p.y
    step(a, b, { q: true, e: true, attack: true }, 0.02)
    assert(b.p.q > 0 && b.p.e > 0)
    assert(b.enemies.length < 2 || b.enemies[0].hp < b.enemies[0].max)
    b.p.hp = 0
    step(a, b, {}, 0.02)
    assert.equal(b.end, 'lost')
  }
  s.n = 144
  for (let i = 0; i < 9; i++) recruit(s, i)
  assert.equal(s.team.length, 3)
  assert.equal(s.met.length, 9)
  assert(!dateWith(s, 0))
  assert(!marry(s, 0))
  s.bond.fill(25)
  s.gold = 2000
  s.herb = 30
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) assert(story(s, i))
  assert(!dateWith(s, 1))
  for (let j = 0; j < 3; j++) assert(dateWith(s, 0))
  buy(s, 'house')
  assert(marry(s, 0))
  assert(!marry(s, 2))
  s.level = 10
  spend(s, 1)
  assert.equal(s.skills[1], 0)
  spend(s, 0)
  spend(s, 0)
  spend(s, 1)
  assert.equal(s.skills[1], 1)
  assert.deepEqual(JSON.parse(JSON.stringify(s)), s)
  assert.equal(reports.length, 36)
  assert(reports.every((t) => t.length === 6))
  let kinds = new Set()
  for (let n = 0; n < goal; n++) {
    s.n = n
    for (let i = 0; i < posts; i++) {
      s.post = i
      let b = battle(s)
      kinds.add(b.type)
      for (let node of b.nodes)
        assert(b.walls.every((w) => dist(w, node) > 100))
      b.wave = b.maxWaves - 1
      spawn(s, b)
      if (i === posts - 1 && n % 36 === 35) assert(b.enemies[0].royal)
    }
  }
  assert.equal(kinds.size, 6)
  console.log(
    'Classes, morte, mapa, palácios, grupo, vínculos, casa, talentos e serialização OK',
  )
  s = migrateWorld(start(Number(config.CLASS || 1), 'Teste'))
  s.style = Number(config.ART || 0) % 2
  s.stance = Number(config.STANCE || 0)
  s.plan = Number(config.PLAN || 0)
  const draw = rng(12561 + s.c)
  recruit(s, 0)
  recruit(s, 1)
  let failures = 0,
    seconds = 0,
    clears = 0
  while (s.n < (full ? goal : 2)) {
    if (config.PRIZES) {
      const f = s.fortune
      while (drawPrize(s, draw)) {}
      f.equipped = [1, 6].filter((id) => f.items.includes(id))
      const magic = Number(config.ART)
      if (f.powers.includes(magic)) f.magic = magic
    }
    if (s.n === 1 && s.team.length < 3) recruit(s, 2)
    for (let i of s.team) story(s, i)
    if (config.PERKS && s.n >= 1) {
      // Perfil de regressão com os benefícios pessoais já desbloqueados.
      s.trails[0] = 3
      s.trails[1] = 3
      s.trails[2] = 2
    }
    for (let k of [0, 3, 1, 2, 4, 5])
      if (s.skills[k] < 5) {
        spend(s, k)
        break
      }
    for (let key of ['gear', 'armor']) buy(s, key)
    if (s.herb < 8) buy(s, 'herb')
    let b = battle(s)
    while (!b.end && b.elapsed < 330) {
      let p = b.p,
        t = near(p, b.enemies),
        node = b.nodes.find((n) => !n.open)
      let reach = Math.min(205, classes[s.c][3] * 0.78)
      let target =
        t && dist(p, t) > reach + 55
          ? t
          : node && ![3, 5].includes(b.type)
            ? node
            : t
      let x = 0,
        y = 0
      if (target && dist(p, target) > (target === node ? 40 : reach)) {
        x = target.x - p.x
        y = target.y - p.y
      }
      const z = b.zones.find((a) => dist(p, a) < a.r + 5)
      if (z) {
        x = p.x - z.x || 50
        y = p.y - z.y || 50
      }
      if (x || y) {
        let a = Math.atan2(y, x) + Math.sin(b.elapsed * 2) * 0.78
        x = Math.cos(a)
        y = Math.sin(a)
      }
      step(
        s,
        b,
        {
          x,
          y,
          q: !!t,
          e: !!t,
          attack: true,
          h: p.hp < p.max * 0.5,
          art: !!config.ART && !!t,
          guard: !!config.ART && !!z && z.t < 0.35,
          dash: !!z,
        },
        Number(config.DT || 0.05),
      )
    }
    if (b.end !== 'won') {
      failures++
      if (failures < 6)
        console.log(
          'Falha',
          s.n,
          s.post,
          b.end,
          b.done,
          b.enemies.length,
          b.elapsed,
        )
      throw Error('Batalha incompleta')
    } else {
      seconds += b.elapsed
      clears++
    }
    if (!s.post && s.n % 36 === 0) {
      choose(s, 0)
      console.log(
        'Reino',
        s.n / 36,
        seconds / 3600,
        'h acumuladas',
        failures,
        'falhas',
      )
    }
  }
  console.log({ clears, failures, seconds, mean: seconds / clears })
  if (full) {
    assert.equal(
      s.codex.reduce((a, b) => a + b, 0),
      s.kills,
    )
    assert(s.codex.slice(27).every((n) => n === 1))
    assert.equal(
      s.paths.flat().reduce((a, b) => a + b, 0),
      323,
    )
    assert.equal(s.choices.length, 6)
    assert.equal(failures, 0)
  }
}
