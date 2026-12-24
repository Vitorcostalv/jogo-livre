const fs = require('node:fs'),
  assert = require('node:assert/strict')
const source = [
  'src/content/lore.js',
  'src/game/grimoires.js',
  'src/game/engine.js',
  'src/game/fortune.js',
  'src/game/world.js',
  'src/game/ruins.js',
]
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n')
Function(
  'assert',
  'window',
  source + '\n;(' + tests.toString() + ')()',
)(assert, { addEventListener() {} })
function tests() {
  for (let r = 0; r < 6; r++) {
    const z = makeBoard(r)
    assert(!traceBeam(z).ok)
    for (let m of z.lenses) m.slash = m.correct
    assert(traceBeam(z).ok)
    const p = migrateWorld(start(1, 'Teste'))
    p.amulets = [r]
    p.charm = r
    validateWorld(p)
    recruit(p, 0)
    const b = battle(p)
    spawn(p, b)
    b.p.hp -= 30
    b.party[1].hp = 0
    step(p, b, { h: true, dash: true, guard: true }, 0.02)
    if (r === 0) assert(b.p.pot < 4.01)
    if (r === 1) assert(b.p.dash < 2.3)
    if (r === 2) assert(b.guard > 0.55)
    if (r === 3) {
      const e = b.enemies[0],
        base = e.cd
      e.root = 5
      step(p, b, {}, 0.02)
      assert(e.cd > base - 0.01)
    }
    if (r === 4) {
      b.p.hp -= 50
      b.p.inv = 0
      let base = b.p.hp
      b.zones.push({
        source: b.enemies[0],
        x: b.p.x,
        y: b.p.y,
        t: 0,
        r: 60,
        scale: 1,
      })
      step(p, b, {}, 0.02)
      assert(b.p.hp > base)
    }
    if (r === 5) assert(b.party[1].hp > 0 && b.revived)
  }
  console.log('Seis salas e talismãs validados.')
  const saved = (s) => JSON.parse(JSON.stringify(s))
  let count = 0
  function permutations(order, remaining) {
    if (remaining.length) {
      for (let r of remaining)
        permutations(
          [...order, r],
          remaining.filter((i) => i !== r),
        )
      return
    }
    let s = migrateWorld(start(0, 'Mar'))
    assert(!travel(s, 5))
    for (let r of order) {
      assert(travel(s, r))
      finish(s)
      assert.equal(s.post, 1)
    }
    for (let r of [...order, 5]) {
      assert(travel(s, r))
      if (r !== 5) assert.equal(s.post, 1)
      for (let j = s.post; j < 216; j++) {
        assert.equal(missionId(s), r * 36 + Math.floor(j / 6))
        finish(s)
        if (j % 51 === 0) validateWorld(saved(s))
      }
      assert(pendingCrown(s))
      assert.equal(crownIndex(s), r)
      assert(!travel(s, 0))
      validateWorld(saved(s))
      choose(s, r % 2)
      assert(!pendingCrown(s))
      assert.equal(s.choices[s.reigns.indexOf(r)], r % 2)
      validateWorld(saved(s))
    }
    assert.equal(s.n, 216)
    assert.equal(s.choices.length, 6)
    count++
  }
  permutations([], [0, 1, 2, 3, 4])
  assert.equal(count, 120)
  for (let n = 0; n <= 216; n++) {
    for (let post = 0; post < (n === 216 ? 1 : 6); post++) {
      let s = start(3, 'Viajante')
      for (let k of ['bond', 'dates', 'stories', 'memories'])
        s[k] = s[k].slice(0, 9)
      s.n = n
      s.post = post
      s.choices = Array(Math.floor(n / 36)).fill(0)
      migrateWorld(s)
      validateWorld(s)
      assert.equal(missionId(s), Math.min(n, 215))
      assert.equal(s.dates.length, 24)
    }
  }
  for (let i = 0; i < 24; i++) {
    let s = migrateWorld(start(i % 9, 'Viajante'))
    s.n = 160
    if (i >= 18) s.fortune.heroes.push(i - 18)
    else if (i >= 9) s.rescued.push(i)
    recruit(s, i)
    assert(s.team.includes(i))
    s.bond[i] = 30
    while (story(s, i)) {}
    s.herb = 100
    s.house = true
    if (cast[i][2]) {
      for (let j = 0; j < 3; j++) assert(dateWith(s, i))
      assert(marry(s, i))
      assert(outings[i].length === 2)
    } else assert(!dateWith(s, i))
    assert(personal[i].length === 3)
    recruit(s, i)
    dispatch(s, i, 0)
    dispatch(s, i, 1)
    assert.equal(s.orders.length, 1)
    recruit(s, i)
    assert(!s.team.includes(i))
    const herbs = s.herb
    for (let j = 0; j < 3; j++) turnWorld(s)
    assert.equal(s.herb, herbs + 6)
    assert.equal(s.orders.length, 0)
    s.style = Math.floor(i / 9)
    let b = battle(s)
    spawn(s, b)
    step(s, b, { art: true, guard: true }, 0.02)
    assert(b.guard > 0 && b.artCd > 0)
    b.zones.push({
      source: b.enemies[0],
      x: b.p.x,
      y: b.p.y,
      t: 0,
      r: 80,
      scale: 1,
    })
    step(s, b, {}, 0.02)
    assert.equal(b.p.hp, b.p.max)
  }
  console.log(
    '120 ordens de reinos, 1297 saves antigos, 24 aliados, 18 técnicas, tarefas e aparos conferidos.',
  )
}
