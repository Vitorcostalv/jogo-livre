const fs = require('node:fs')
const source = [
  'src/content/lore.js',
  'src/game/grimoires.js',
  'src/game/engine.js',
  'src/game/fortune.js',
  'src/game/hunts.js',
]
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n')
Function(
  'assert',
  source + '\n;(' + suite.toString() + ')()',
)(require('node:assert/strict'))
function suite() {
  const newGame = () => migrateWorld(start(2, 'Viajante'))
  const s = newGame()
  assert.deepEqual(milestones(s), [])
  assert(!purchaseBook(s, 1))
  assert(purchaseBook(s, 0))
  assert.equal(s.gold, 15)
  assert(!purchaseBook(s, 0))
  assert.equal(s.gold, 15)
  s.gold = 10000
  assert(!purchaseBook(s, 10))
  assert(!purchaseBook(s, 12))
  s.reigns = [0, 1, 2, 3, 4, 5]
  for (let i = 1; i < 12; i++) assert(purchaseBook(s, i))
  assert(s.library.owned.includes(17))
  s.kills = 1200
  s.tracks.fill(216)
  s.house = true
  s.spouse = 1
  s.amulets = [0, 1, 2]
  s.met = cast.map((_, i) => i)
  s.team = [0, 1, 2]
  s.relics = Array.from({ length: 18 }, (_, i) => i)
  s.hunts = [0, 1, 2, 3, 4, 5]
  s.twins = s.hunts.slice()
  s.trails.fill(2)
  s.paths[0] = [10, 10]
  s.bounties = Array.from({ length: 33 }, (_, i) => i)
  s.fortune.tokens = 1000
  s.met = []
  while (drawPrize(s, rng(66))) {}
  s.met = cast.map((_, i) => i)
  Object.assign(s.library, { casts: 50, combo: 15, parries: 5 })
  milestones(s)
  assert.equal(s.library.earned.length, 24)
  assert.equal(s.library.owned.length, 18)
  assert.deepEqual(milestones(s), [])
  validateLibrary(s)
  for (let i = 0; i < 24; i++) {
    s.library.title = i
    assert(hasTitle(s, feats[i][5]))
    validateLibrary(s)
  }
  s.library.title = -1
  for (let i = 0; i < 18; i++) {
    s.library.book = i
    const b = battle(s)
    spawn(s, b)
    const p = b.p,
      t = b.enemies[0]
    for (let e of b.enemies) {
      e.x = p.x + 65
      e.y = p.y
      e.hp = e.max = 2000
    }
    b.party[1].hp = 0
    p.hp = p.max * 0.4
    p.q = p.e = b.artCd = 6
    b.zones.push({})
    t.shield = true
    if (i === 11) t.hp = 200
    assert(castVolume(s, b))
    assert(!castVolume(s, b))
    assert.equal(b.bookCd, volumes[i][2])
    const effect = [
      p.hp > p.max * 0.65 && p.inv === 1,
      t.root === 3 && !t.shield,
      dist(p, t) > 150,
      t.root === 2 && dist(t, p) <= 45,
      b.pulses[0]?.count === 3,
      b.fury === 6,
      p.inv === 4,
      t.hp === 1910,
      t.dot === 6 && p.hp > p.max * 0.4,
      p.inv === 2 && p.x < t.x,
      b.party[1].hp > 0,
      t.hp === 0,
      p.q === 0 && p.e === 0 && b.artCd === 0,
      b.pulses[0]?.count === 4,
      t.root === 3,
      t.hp === 1610,
      b.party[1].hp > 0 && p.inv === 2,
      t.root === 4 && !b.zones.length && b.artCd === 0,
    ]
    assert(effect[i], volumes[i][0])
  }
  const a = newGame(),
    fight = battle(a)
  for (let i = 0; i < 5; i++) {
    fight.guard = 0.3
    fight.p.inv = 0
    fight.zones.push({
      x: fight.p.x,
      y: fight.p.y,
      r: 50,
      t: 0,
      scale: 1,
      natural: true,
      source: { hp: 1 },
    })
    step(a, fight, {}, 0.02)
  }
  milestones(a)
  assert(a.library.owned.includes(12))
  a.library.book = 17
  assert.throws(() => validateLibrary(a))
  console.log(
    '18 efeitos e recargas, 24 conquistas e títulos, compras e 5 aparos OK',
  )
}
