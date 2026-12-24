const fs = require('node:fs')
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
  source + '\n;(' + test.toString() + ')()',
)(require('node:assert/strict'), { addEventListener() {} })
function test() {
  const reset = () => migrateWorld(start(1, 'Teste'))
  const random = rng(97115),
    counts = [0, 0, 0, 0, 0]
  for (let i = 0; i < 100000; i++) {
    let s = reset()
    let [k] = drawPrize(s, random)
    counts[k]++
    assert.equal(s.fortune.tokens, 15)
  }
  for (let [i, t] of [15, 15, 25, 25, 20].entries())
    assert(Math.abs(counts[i] / 1000 - t) < 0.55)
  let highest = 0
  for (let n = 0; n < 500; n++) {
    const s = reset(),
      f = s.fortune
    f.tokens = 1000
    const found = new Set()
    while (odds(f).some(Boolean)) {
      const weights = odds(f)
      assert(Math.abs(weights.reduce((a, b) => a + b, 0) - 100) < 1e-6)
      let { dry, miss } = f,
        remaining = f.heroes.length < 6
      const [k, id] = drawPrize(s, random)
      if (k < 3) {
        const token = k + '-' + id
        assert(!found.has(token))
        found.add(token)
      }
      if (dry === 3) assert(k < 3)
      if (miss === 9 && remaining) assert.equal(k, 0)
      validateFortune(s)
    }
    assert.equal(found.size, 24)
    assert.equal(f.tokens, 1000 - 5 * f.rolls)
    highest = Math.max(highest, f.rolls)
    const left = f.tokens
    assert(!drawPrize(s, random))
    assert.equal(left, f.tokens)
    assert(s.met.length === 6)
    for (let i = 0; i < 6; i++) {
      recruit(s, 18 + i)
      assert(available(s, 18 + i))
    }
    assert.equal(s.team.length, 3)
    f.magic = 0
    for (let i = 0; i < 6; i++) {
      f.magic = i
      let b = battle(s)
      spawn(s, b)
      b.party[1].hp = 0
      step(s, b, { art: true }, 0.02)
      assert(b.artCd > 0)
      if (i === 1) assert(b.party[1].hp > 0)
    }
    for (let j = 0; j < 12; j++) {
      toggleGear(s, j)
      assert(owns(s, j))
      toggleGear(s, j)
      assert(!owns(s, j))
    }
    toggleGear(s, 0)
    toggleGear(s, 1)
    toggleGear(s, 2)
    assert(!owns(s, 2))
    validateFortune(s)
  }
  let poor = reset()
  poor.fortune.tokens = 4
  assert.equal(drawPrize(poor, random), null)
  assert.equal(poor.fortune.tokens, 4)
  console.log({ counts, completeCollections: 500, highest })
}
