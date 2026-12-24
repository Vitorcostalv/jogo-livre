const fs = require('node:fs')
const path = require('node:path')
const target = path.resolve(process.argv[2] || 'dist/As-Seis-Mares-3D.html')
process.chdir(path.resolve(__dirname, '..'))
const read = (file) => fs.readFileSync(file, 'utf8')
const embed = (file, mime) =>
  'data:' + mime + ';base64,' + fs.readFileSync(file).toString('base64')
const css = read('src/ui/style.css').replace(
  /url\(["']?\.\.\/\.\.\/(assets\/images\/[\w-]+\.webp)["']?\)/g,
  (_, f) => 'url(' + embed(f, 'image/webp') + ')',
)
const html = read('index.html')
  .replace('</head>', () => '<!-- Three.js\n' + read('vendor/three/LICENSE') + '--></head>')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(/<script src="([^"]+)"><\/script>/g, (_, file) => {
    const code = read(file).replace(
      /['"](assets\/audio\/[\w-]+\.mp3)['"]/g,
      (_, f) => "'" + embed(f, 'audio/mpeg') + "'",
    )
    return '<script>' + code + '</script>'
  })
if (/<script src=|assets\/(audio|images)\//.test(html))
  throw Error('Referência externa')
fs.mkdirSync(path.dirname(target), { recursive: true })
fs.writeFileSync(target, html)
