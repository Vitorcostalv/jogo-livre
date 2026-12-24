const amulets = [
  ['Seiva', 'Ervas se recuperam 2 segundos mais cedo.'],
  ['Espuma', 'Esquiva recarrega 0,35 s mais cedo.'],
  ['Bronze', 'A janela de aparo aumenta para 0,6 s.'],
  ['Geada', 'Imobilizar também atrasa o próximo ataque do alvo.'],
  ['Seda', 'Um aparo bem-sucedido recupera 8% de vida.'],
  [
    'Aurora',
    'O primeiro aliado derrotado em cada posto revive com 35% da vida.',
  ],
]
// Coordenadas das lentes ao longo do feixe de referência, a partir da esquerda.
const mirrors = [
  [
    [1, 4],
    [1, 1],
    [4, 1],
    [4, 3],
  ],
  [
    [2, 1],
    [2, 5],
    [4, 5],
    [4, 2],
    [5, 2],
    [5, 4],
  ],
  [
    [1, 3],
    [1, 0],
    [5, 0],
    [5, 5],
    [2, 5],
    [2, 4],
    [4, 4],
    [4, 2],
  ],
  [
    [4, 1],
    [4, 5],
    [1, 5],
    [1, 3],
    [3, 3],
    [3, 2],
    [5, 2],
    [5, 4],
  ],
  [
    [1, 2],
    [1, 5],
    [4, 5],
    [4, 3],
    [2, 3],
    [2, 0],
    [5, 0],
    [5, 6],
    [3, 6],
    [3, 4],
  ],
  [
    [2, 5],
    [2, 1],
    [5, 1],
    [5, 3],
    [3, 3],
    [3, 0],
    [6, 0],
    [6, 6],
    [1, 6],
    [1, 2],
    [4, 2],
    [4, 4],
  ],
]
function makeBoard(r) {
  let lenses = mirrors[r].map(([x, y], i, route) => {
    const [px, py] = route[i - 1] || [-1, y],
      [nx, ny] = route[i + 1] || [7, y]
    const correct =
      Math.sign(x - px) === Math.sign(ny - y) &&
      Math.sign(y - py) === Math.sign(nx - x)
    return { x, y, correct, slash: i % 3 === 1 ? correct : !correct }
  })
  return { r, lenses, turns: 0, done: false, hint: -1 }
}
function traceBeam(board) {
  const lenses = board.lenses,
    visited = new Set(),
    seen = new Set(),
    points = []
  let x = -1,
    y = lenses[0].y,
    dx = 1,
    dy = 0
  points.push([x, y])
  for (let step = 0; step < 220; step++) {
    x += dx
    y += dy
    points.push([x, y])
    if (x < 0 || x > 6 || y < 0 || y > 6) break
    const key = [x, y, dx, dy].join(',')
    if (seen.has(key)) break
    seen.add(key)
    const i = lenses.findIndex((m) => m.x === x && m.y === y)
    if (i === -1) continue
    visited.add(i)
    const sign = lenses[i].slash ? 1 : -1
    ;[dx, dy] = [sign * dy, sign * dx]
  }
  return {
    points,
    visited,
    ok: x === 7 && y === lenses.at(-1).y && visited.size === lenses.length,
  }
}
let puzzle = null
function ruin(r) {
  if (!canTravel(s, r)) return
  field = null
  release()
  puzzle = makeBoard(r)
  showBoard()
}
function rotateLens(i) {
  if (!puzzle || puzzle.done) return
  puzzle.lenses[i].slash = !puzzle.lenses[i].slash
  puzzle.turns++
  puzzle.hint = -1
  showBoard()
}
function hint() {
  puzzle.hint = puzzle.lenses.findIndex((a) => a.slash !== a.correct)
  showBoard()
}
function showBoard() {
  const { r, lenses, turns } = puzzle
  const beam = traceBeam(puzzle),
    pos = (v) => v * 10 + 15
  const path = beam.points.map(([x, y]) => pos(x) + ',' + pos(y)).join(' ')
  const stones = lenses
    .map(
      (a, i) =>
        '<button class="lens ' +
        (beam.visited.has(i) ? 'glow ' : '') +
        (puzzle.hint === i ? 'advice' : '') +
        '" aria-label="Girar lente ' +
        (i + 1) +
        '" onclick="rotateLens(' +
        i +
        ')" style="left:' +
        pos(a.x) / 0.9 +
        '%;top:' +
        pos(a.y) / 0.9 +
        '%;--slant:' +
        (a.slash ? 45 : -45) +
        'deg"></button>',
    )
    .join('')
  const figure =
    '<div class="chamber"><svg viewBox="0 0 90 90" aria-hidden="true"><defs><pattern id="tiles" patternUnits="userSpaceOnUse" width="10" height="10"><rect width="10" height="10" fill="#10232d" stroke="#28414c" stroke-width=".3"/></pattern></defs><rect x="10" y="10" width="70" height="70" fill="url(#tiles)"/><circle cx="5" cy="' +
    pos(lenses[0].y) +
    '" r="3" fill="#ffce6b"/><circle cx="85" cy="' +
    pos(lenses.at(-1).y) +
    '" r="3" fill="#68fbda"/><polyline points="' +
    path +
    '" fill="none" stroke="#ffb542" stroke-width="1.4"/><polyline class="ray" points="' +
    path +
    '" fill="none" stroke="#fffbd9" stroke-width=".55"/></svg>' +
    stones +
    '</div>'
  if (beam.ok && !puzzle.done) {
    puzzle.done = true
    if (!s.amulets.includes(r)) {
      s.amulets.push(r)
      s.charm = r
      s.gold += 100
      save()
    }
  }
  page(
    '<header><div>' +
      eye(realms[r][0]) +
      '<h2>Sala dos espelhos</h2></div>' +
      btn('Sair das ruínas', 'explore(' + r + ')') +
      '</header><div class="split">' +
      figure +
      card(
        eye(
          beam.visited.size +
            '/' +
            lenses.length +
            ' lentes • ' +
            turns +
            ' movimentos',
        ) +
          (beam.ok
            ? '<h3>Talismã de ' +
              amulets[r][0] +
              '</h3><p>' +
              amulets[r][1] +
              '</p>' +
              btn('Ver talismãs', 'camp(2)', 'primary')
            : '<h3>Leve a luz ao cristal</h3><p>Toque nos espelhos. Faça o feixe dourado passar por todas as lentes e alcançar o cristal verde à direita.</p>' +
              row(
                btn('Pedir pista', 'hint()') +
                  btn('Reiniciar', 'ruin(' + r + ')'),
              ) +
              (puzzle.hint >= 0 ? '<p>Gire a lente marcada em rosa.</p>' : '')),
      ) +
      '</div>',
  )
}
function charms() {
  return card(
    eye('Talismãs • ' + s.amulets.length + '/6') +
      (s.amulets.length
        ? '<div class="grid two">' +
          s.amulets
            .map((i) =>
              btn(
                amulets[i][0] + '<br><small>' + amulets[i][1] + '</small>',
                's.charm=' + i + ';camp(2)',
                s.charm === i ? 'on' : '',
              ),
            )
            .join('') +
          '</div>'
        : '<p>Procure as ruínas de cada reino em Explorar. Resolva os espelhos para obter um efeito passivo.</p>'),
  )
}
