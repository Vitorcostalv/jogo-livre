// Gera uma edição portátil sem solicitações externas.
const fs = require('node:fs')
const read = (file) => fs.readFileSync(file, 'utf8')
let css = read('style.css').replace(
  /url\(["']?([a-z]+\.webp)["']?\)/g,
  (_, file) =>
    'url(data:image/webp;base64,' +
    fs.readFileSync(file).toString('base64') +
    ')',
)
let html = read('index.html')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(
    /<script src="([^"]+)"><\/script>/g,
    (_, file) =>
      '<script>' +
      (file === 'media.js'
        ? read(file).replace(
            /['"]([a-z]+\.mp3)['"]/g,
            (_, name) =>
              "'data:audio/mpeg;base64," +
              fs.readFileSync(name).toString('base64') +
              "'",
          )
        : read(file)) +
      '</script>',
  )
if (/<script src=|url\(["']?[a-z]+\.webp/.test(html))
  throw Error('Restou uma dependência externa')
fs.writeFileSync(process.argv[2] || 'As-Seis-Mares.html', html)
