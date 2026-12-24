const mediaFiles = {
  hike: 'assets/audio/hike.mp3',
  parry: 'assets/audio/parry.mp3',
  ember: 'assets/audio/ember.mp3',
  tide: 'assets/audio/tide.mp3',
  hearth: 'assets/audio/hearth.mp3',
  surf: 'assets/audio/surf.mp3',
}
const tracks = {}
let muted = false,
  playing = '',
  unlocked = false,
  volume = 0.48
try {
  muted = localStorage.getItem('mares-silent') === '1'
  volume = limit(
    Number(localStorage.getItem('mares-volume') ?? 0.48) || 0,
    0,
    1,
  )
} catch {}
function music(name) {
  playing = name
  if (!unlocked) return
  for (const [k, v] of Object.entries(tracks))
    if (k !== name || muted || document.hidden) v.pause()
  if (muted || !name || document.hidden) return
  const a = (tracks[name] ??= new Audio(mediaFiles[name]))
  a.loop = true
  a.volume = volume
  if (a.paused) a.play().catch(() => {})
}
function effect(key, mult = 0.42) {
  if (!unlocked || muted || !mediaFiles[key] || document.hidden) return
  const a = (tracks[key] ??= new Audio(mediaFiles[key]))
  a.volume = mult * volume
  if (!a.paused && a.currentTime < 0.2) return
  a.currentTime = 0
  a.play().catch(() => {})
}
function soundText() {
  return muted ? 'Som desligado' : 'Som ligado'
}
function toggleMusic() {
  muted = !muted
  try {
    localStorage.setItem('mares-silent', muted ? '1' : '0')
  } catch {}
  music(playing)
  document
    .querySelectorAll('.sound')
    .forEach((e) => (e.textContent = soundText()))
}
function loudness(v) {
  volume = Number(v)
  try {
    localStorage.setItem('mares-volume', volume)
  } catch {}
  music(playing)
}
document.addEventListener('visibilitychange', () => music(playing))
for (const event of ['pointerdown', 'keydown', 'click'])
  document.addEventListener(
    event,
    () => {
      if (!unlocked) {
        unlocked = true
        music(playing || 'tide')
      }
    },
    true,
  )
const openingLines = [
  'Antes da primeira maré, havia seis caminhos até o mar.',
  'Naquela noite, só uma luz permaneceu acesa.',
  'Do outro lado da água, alguém ainda se lembrava de você.',
]
let introToken = 0
function intro(replay = false) {
  const token = ++introToken
  music('surf')
  app.innerHTML =
    '<div class="film"><canvas width="960" height="540" id="intro"></canvas><div class="subtitle"></div><div class="skip">' +
    btn(soundText(), 'toggleMusic()', 'sound') +
    btn('Pular abertura', 'endIntro(' + replay + ')') +
    '</div></div>'
  const canvas = $('intro'),
    startTime = performance.now()
  const seed = rng(521)
  const stars = Array.from({ length: 100 }, () => [
    seed() * 960,
    seed() * 240,
    seed() * 6,
  ])
  function draw(now) {
    if (token !== introToken || !canvas.isConnected) return
    let t = (now - startTime) / 1000
    if (t >= 16) return endIntro(replay)
    const phase = Math.floor(t / 5.34),
      text = app.querySelector('.subtitle')
    text.textContent = openingLines[phase]
    text.style.opacity = limit(
      Math.sin(((t % 5.34) / 5.34) * Math.PI) * 3,
      0,
      1,
    )
    g = canvas.getContext('2d')
    const grad = g.createLinearGradient(0, 0, 0, 355)
    grad.addColorStop(0, '#101733')
    grad.addColorStop(0.57, '#415679')
    grad.addColorStop(1, '#ee9978')
    rect(0, 0, 960, 540, grad)
    for (let [x, y, p] of stars) {
      g.globalAlpha = 0.52 + Math.sin(p + t) * 0.4
      rect(x, y, 2, 2, '#fff3ca')
    }
    g.globalAlpha = 1
    const mx = 660 - t * 2,
      my = 183 - t * 3
    for (let i = 7; i > 0; i--)
      oval(mx, my, 66 + i * 10, 66 + i * 10, '#ffe5b30b')
    oval(mx, my, 66, 66, '#fff1c3')
    for (let i = 0; i < 19; i++) {
      let x = ((i * 379 + t * 6) % 1320) - 160,
        y = 50 + ((i * 167) % 219)
      for (let j = 0; j < 5; j++)
        rect(x + j * 17, y + Math.sin(j) * 9, 108 - j * 10, 16, '#ffc99a1d')
    }
    for (let k = 0; k < 3; k++)
      for (let x = 0; x < 960; x += 4) {
        let h =
          Math.pow(Math.abs(Math.sin(x * 0.006 + k * 1.7)), 2) * 90 +
          Math.sin(x * 0.035 + k) * 12
        rect(x, 296 + k * 27 - h, 4, 140, ['#644e6e', '#353755', '#14283b'][k])
      }
    rect(0, 340, 960, 200, '#113650')
    for (let i = 0; i < 112; i++) {
      let y = i * 2 + 340
      let x = mx + Math.sin(i * 6 + t * 3) * i * 0.45,
        w = (Math.cos(i * 7 + t * 4) + 1.2) * 60
      rect(x - w * 0.5, y, w, 2, '#eeb99078')
      for (let j = 0; j < 6; j++)
        rect(
          (j * 233 + i * 97 + Math.sin(i + t) * 11) % 960,
          y,
          14 + (i % 32),
          2,
          '#80d5e330',
        )
    }
    for (let x = 0; x < 490; x += 4) {
      let y = 260 + x * 0.42 + Math.sin(x / 19) * 12
      rect(x, y, 4, 540 - y, '#081a29')
    }
    for (let i = 0; i < 24; i++)
      rect(
        196 + i,
        271 - i * 6,
        86 - 2 * i,
        7,
        i % 4 === 0 ? '#273144' : '#22283a',
      )
    rect(204, 119, 71, 12, '#081726')
    rect(213, 85, 53, 34, '#10152a')
    for (let i = 0; i < 12; i++)
      rect(203 + i * 3, 83 - i * 2, 73 - i * 6, 4, '#061722')
    let strength = limit((t - 3) * 1.9, 0, 1),
      y = 165 + Math.sin(t * 1.4) * 135
    if (strength) {
      g.globalAlpha = strength
      g.beginPath()
      g.moveTo(235, 103)
      g.lineTo(960, y - 83)
      g.lineTo(960, y + 83)
      g.closePath()
      g.fillStyle = '#ffdf8a45'
      g.fill()
      for (let j = 0; j < 6; j++)
        oval(239, 102, 18 + 6 * j, 18 + 6 * j, '#ffcf5421')
      rect(220, 90, 38, 23, '#ffe18b')
      g.globalAlpha = 1
    }
    for (let i = 0; i < 9; i++) {
      let x = 50 + t * 38 + i * 31,
        y = 70 + i * 9 + Math.sin(t + i) * 7
      for (let d of [-1, 1])
        line(x, y, x + d * 9, y - 5 * Math.sin(t * 5 + i), '#101622', 3)
    }
    let sx = 915 - t * 28,
      sy = 409 + Math.sin(t * 2.4) * 5
    g.save()
    g.translate(sx, sy)
    g.rotate(Math.sin(t * 2) * 0.04)
    for (let j = 0; j < 10; j++)
      rect(-44 + j * 2, j * 2, 88 - j * 4, 2, '#06111f')
    rect(0, -92, 4, 94, '#071627')
    for (let i = 0; i < 24; i++) rect(-i * 2, -85 + i * 3, i * 2, 3, '#d18465')
    oval(-20, -6, 4, 5, '#ffe38e')
    g.restore()
    for (let x = 0; x < 960; x += 4) {
      let h = 454 + Math.sin(x / 35 + t * 2) * 12 + Math.cos(x / 58 - t) * 11
      rect(x, h, 4, 120, '#041322')
    }
    if (t > 9)
      for (let i = 0; i < 155; i++) {
        const x = (i * 127 - t * 90 + 2000) % 1000,
          y = (i * 89 + t * 320) % 550
        line(x, y, x - 3, y + 11, '#cdefff59', 1)
      }
    g.globalAlpha = limit(Math.max(1 - t, t - 15), 0, 1)
    rect(0, 0, 960, 540, '#030b15')
    g.globalAlpha = 1
    requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
}
function endIntro(replay) {
  introToken++
  music('tide')
  if (replay) title()
  else prologue()
}
