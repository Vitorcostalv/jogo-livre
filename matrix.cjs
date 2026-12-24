// Regressão das combinações de classe, estilo e formação com passo fixo.
const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const output = process.argv[2] || 'matrix.jsonl'
const from = Date.now()
let count = 0,
  failed = 0
const variants = process.env.PRIZES ? [0, 1, 2, 3, 4, 5] : [0, 1]
for (let mode of variants)
  for (let stance of process.env.PRIZES ? [mode % 3] : [0, 1, 2])
    for (let c of [2, 1, 0, 3, 4, 5, 6, 7, 8]) {
      if (process.env.SHARD && mode % 2 !== Number(process.env.SHARD) - 1)
        continue
      const stamp = Date.now()
      const env = {
        ...process.env,
        CLASS: String(c),
        ART: String(mode),
        STANCE: String(stance),
        DT: String(1 / 60),
      }
      const run = spawnSync(process.execPath, ['test.cjs', '--full'], {
        env,
        encoding: 'utf8',
        timeout: 480000,
      })
      const seconds = Number((run.stdout.match(/seconds: ([0-9.]+)/) || [])[1])
      const passed =
        run.status === 0 && seconds > 0 && run.stdout.includes('clears: 1296')
      const data = {
        c,
        mode,
        stance,
        passed,
        seconds,
        elapsed: (Date.now() - stamp) / 1000,
        at: new Date().toISOString(),
      }
      if (!passed) {
        data.error = run.stdout.slice(-480) + run.stderr.slice(0, 320)
        failed++
      }
      fs.appendFileSync(output, JSON.stringify(data) + '\n')
      console.log(++count, data)
    }
console.log({ count, failed, elapsed: (Date.now() - from) / 1000 })
if (failed) process.exitCode = 1
