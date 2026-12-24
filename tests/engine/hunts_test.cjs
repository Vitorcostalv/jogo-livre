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
  source + '\n;(' + test.toString() + ')()',
)(require('node:assert/strict'))
function test() {
  const reset = (c = 0) => {
    const s = start(c, 'Batedora')
    s.n = 180
    s.choices = [0, 1, 1, 0, 0]
    migrateWorld(s)
    s.team = [0, 1, 2]
    s.met = [0, 1, 2]
    s.stories.fill(3)
    s.skills.fill(5)
    s.armor = 20
    s.gear = 20
    return s
  }
  const s = reset()
  assert.throws(() => huntStart(s, 0, true))
  assert.throws(() => huntStart(start(1, 'x'), 5))
  assert(!shopBuy(s, 1, 1, 2))
  s.gold = 50000
  for (let r = 0; r < 6; r++)
    for (let shop = 0; shop < 2; shop++) {
      const prev = s.gold
      const price = shopStock(s, r, shop)[2][1]
      assert(shopBuy(s, r, shop, 2))
      assert(!shopBuy(s, r, shop, 2))
      assert.equal(s.gold, prev - price)
    }
  assert.equal(s.fortune.tokens, 50)
  assert.deepEqual(s.stock, [2, 2, 2])
  s.days += 3
  assert(shopBuy(s, 1, 1, 2))
  for (let i = 0; i < 3; i++) {
    const b = huntStart(s, 0)
    const base = b.p.max
    s.potion = i
    prepareFight(s, b)
    prepareFight(s, b)
    assert.equal(s.potion, -1)
    assert.equal(s.stock[i], 1)
    if (i === 0) assert.equal(b.p.max, Math.round(base * 1.35))
    if (i === 1) assert.equal(b.fury, 25)
    if (i === 2) {
      strike(s, b, b.p, true)
      assert.equal(b.p.inv, 12)
    }
  }
  const stats = []
  for (let r = 0; r < 6; r++)
    for (let duo of [false, true]) {
      let wins = 0,
        times = []
      for (let c = 0; c < 9; c++) {
        const s = reset(c)
        if (duo) s.hunts = [0, 1, 2, 3, 4, 5]
        const b = huntStart(s, r, duo)
        assert.equal(b.m.r, r)
        b.pilot = true
        while (!b.end && b.elapsed < 150) {
          let input = { x: 0, y: 0 }
          assist(s, b, input)
          step(s, b, input, 1 / 60)
        }
        assert(b.end)
        assert.equal(s.n, 180)
        assert.equal(s.post, 0)
        assert.equal(
          s.fortune.tokens,
          20 + (b.end === 'won' ? (duo ? 25 : 15) : 0),
        )
        if (b.end === 'won') {
          wins++
          assert((duo ? s.twins : s.hunts).includes(r))
          assert(s.codex[15 + r] > 0)
          if (duo) assert(s.codex[15 + partner(r)] > 0)
          assert(claim(s, 15 + r))
          assert(!claim(s, 15 + r))
          let fare = s.fortune.tokens
          rewardHunt(s, b)
          assert.equal(s.fortune.tokens, fare + 3)
        }
        validateFortune(s)
        times.push(Math.round(b.elapsed))
      }
      stats.push([
        gameHunts[r][0],
        duo ? 'dupla' : 'solo',
        wins,
        Math.min(...times),
        Math.max(...times),
      ])
    }
  console.table(stats)
  assert(stats.every((a) => a[2] > 0))
}
