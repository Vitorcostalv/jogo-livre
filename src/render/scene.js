// Um contexto WebGL compartilhado. Os modelos usam X/Z para o chão e Y para altura.
const stage3D = (() => {
  let gpu,
    scene,
    camera,
    canvas,
    failed = false,
    world,
    kind,
    time,
    labels,
    w,
    h
  const T = window.THREE
  const pools = {},
    colors = new Map()
  let dummy, point, ray, floor
  function init() {
    if (gpu) return true
    if (failed || !T) return false
    try {
      gpu = new T.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      })
      scene = new T.Scene()
      camera = new T.PerspectiveCamera(38, 1, 5, 5000)
      dummy = new T.Object3D()
      point = new T.Vector3()
      ray = new T.Raycaster()
      floor = new T.Plane(new T.Vector3(0, 1, 0), 0)
      scene.add(new T.HemisphereLight(0xfff6ec, 0xbfb7de, 1.82))
      const key = new T.DirectionalLight(0xffe3b5, 2.05)
      key.position.set(-400, 730, 300)
      scene.add(key)
      gpu.shadowMap.enabled = true
      gpu.shadowMap.type = T.PCFShadowMap
      key.castShadow = true
      key.shadow.mapSize.set(1024, 1024)
      Object.assign(key.shadow.camera, {
        left: -810,
        right: 810,
        top: 810,
        bottom: -810,
        near: 50,
        far: 2400,
      })
      key.shadow.camera.updateProjectionMatrix()
      key.shadow.bias = -0.00035
      key.shadow.normalBias = 1.2
      scene.add(key.target)
      scene.sun = key
      const shapes = {
        block: new T.BoxGeometry(),
        ball: new T.DodecahedronGeometry(0.5),
        gem: new T.OctahedronGeometry(0.5),
        trunk: new T.CylinderGeometry(0.5, 0.5, 1, 9),
        spire: new T.ConeGeometry(0.5, 1, 8),
        roof: new T.ConeGeometry(0.5, 1, 4).rotateY(Math.PI / 4),
        halo: new T.RingGeometry(0.462, 0.5, 48).rotateX(-Math.PI / 2),
        disk: new T.CircleGeometry(0.5, 36).rotateX(-Math.PI / 2),
      }
      for (const [id, geo] of Object.entries(shapes)) {
        const transparent = id === 'disk'
        const mat =
          transparent || id === 'halo'
            ? new T.MeshBasicMaterial({
                transparent,
                opacity: transparent ? 0.39 : 1,
                depthWrite: !transparent,
              })
            : new T.MeshLambertMaterial({ flatShading: true })
        const mesh = new T.InstancedMesh(geo, mat, id === 'block' ? 3500 : 1500)
        mesh.frustumCulled = false
        if (id !== 'disk' && id !== 'halo') {
          mesh.castShadow = true
          mesh.receiveShadow = true
        }
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        scene.add(mesh)
        pools[id] = mesh
      }
      gpu.domElement.addEventListener('webglcontextlost', (e) => {
        e.preventDefault()
      })
      return true
    } catch (e) {
      console.warn('WebGL indisponível', e)
      failed = true
      gpu = null
      return false
    }
  }
  function put(id, x, y, z, dx, dy, dz, color, rx = 0, ry = 0, rz = 0) {
    const batch = pools[id],
      i = batch.count
    if (i >= batch.instanceMatrix.count) return
    dummy.position.set(x, y, z)
    dummy.scale.set(dx, dy, dz)
    dummy.rotation.set(rx, ry, rz)
    dummy.updateMatrix()
    batch.setMatrixAt(i, dummy.matrix)
    if (!colors.has(color)) colors.set(color, new T.Color(color))
    batch.setColorAt(i, colors.get(color))
    batch.count++
  }
  const box = (...args) => put('block', ...args)
  const boulder = (...args) => put('ball', ...args)
  const cone = (...args) => put('spire', ...args)
  const cylinder = (...args) => put('trunk', ...args)
  const shadow = (x, z, d) => put('disk', x, 0.55, z, d, 1, d * 0.65, '#191629')
  const circle = (x, z, r, c, y = 2) => put('halo', x, y, z, 2 * r, 1, 2 * r, c)
  function project(x, z, height = 0) {
    point.set(x, height, z).project(camera)
    return { x: ((1 + point.x) * w) / 2, y: ((1 - point.y) * h) / 2 }
  }
  function pick(x, y) {
    ray.setFromCamera({ x: (x / w) * 2 - 1, y: 1 - (y / h) * 2 }, camera)
    ray.ray.intersectPlane(floor, point)
    return { x: point.x, y: point.z }
  }
  function mark(x, z, y, caption, tint = '#fff3c5', ratio = null) {
    labels.push({ x, z, y, caption, tint, ratio })
  }
  function startFrame(target, state, mode, cx, cz, distance, bg) {
    canvas = target
    world = state
    kind = mode
    time = state.elapsed ?? state.time
    w = canvas.width
    h = canvas.height
    if (gpu.domElement.width !== w || gpu.domElement.height !== h)
      gpu.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const street = mode === 'city'
    scene.sun.position.set(cx - 575, 980, cz + 465)
    scene.sun.target.position.set(cx, 0, cz)
    camera.position.set(
      cx,
      distance * (street ? 0.61 : 0.785),
      cz + distance * (street ? 0.79 : 0.62),
    )
    camera.lookAt(cx, 0, cz)
    camera.updateMatrixWorld()
    scene.background = new T.Color(bg)
    labels = []
    for (const m of Object.values(pools)) m.count = 0
  }
  function draw() {
    for (const m of Object.values(pools)) {
      m.instanceMatrix.needsUpdate = true
      if (m.instanceColor) m.instanceColor.needsUpdate = true
    }
    gpu.render(scene, camera)
    const c = canvas.getContext('2d')
    c.drawImage(gpu.domElement, 0, 0)
    canvas.dataset.renderer = 'three'
    c.save()
    c.textAlign = 'center'
    c.font = kind === 'city' ? 'bold 20px system-ui' : 'bold 15px system-ui'
    c.lineWidth = 4
    c.lineJoin = 'round'
    for (const l of labels) {
      const p = project(l.x, l.z, l.y)
      if (p.x < 0 || p.x > w || p.y > h || (kind === 'city' && p.y < 12))
        continue
      p.y = Math.max(18, p.y)
      if (l.caption) {
        c.strokeStyle = '#09192b'
        c.fillStyle = l.tint
        c.strokeText(l.caption, p.x, p.y)
        c.fillText(l.caption, p.x, p.y)
      }
      if (l.ratio !== null) {
        c.fillStyle = '#10162c'
        c.fillRect(p.x - 24, p.y + 3, 48, 6)
        c.fillStyle = l.tint
        c.fillRect(p.x - 23, p.y + 4, 46 * limit(l.ratio, 0, 1), 4)
      }
    }
    c.restore()
  }
  const gold = '#ffbb42',
    metal = '#a5c9db',
    ink = '#252339',
    timber = '#83452d',
    wood = '#b96a34'
  function hero(a, main = false, civil = false) {
    const enemy = a.kind !== undefined,
      k = enemy ? a.kind % 6 : a.c
    const x = a.x,
      z = a.y,
      scale = a.boss ? 1.65 : main ? 1.13 : civil ? 0.91 : 1
    const moving = time - a.walk < 0.18,
      step = moving ? Math.sin(time * 14) * 7 : 0
    const turn = a.dir || 1,
      shift = Math.abs(step) * 0.48 + Math.sin(time * 3 + x) * 0.85
    const cloak =
      a.blink > 0
        ? '#ffffff'
        : enemy
          ? a.boss
            ? '#773778'
            : '#ac2837'
          : classes[k][1]
    const hair = [
      '#513529',
      '#8f4024',
      '#e0c9ff',
      '#342638',
      '#fff1cf',
      '#e07b42',
      '#432533',
      '#492378',
      '#edc663',
    ][k]
    const skin = enemy ? '#77758c' : k % 3 === 0 ? '#b87352' : '#fac194'
    function part(dx, y, dz, sx, sy, sz, color, tilt = 0, roll = 0) {
      box(
        x + dx * turn * scale,
        (y + shift) * scale,
        z + dz * scale,
        sx * scale,
        sy * scale,
        sz * scale,
        color,
        tilt,
        0,
        roll * turn,
      )
    }
    shadow(x, z, 58 * scale)
    if (main) circle(x, z, 28, '#5fffd1')
    for (let d of [-1, 1]) {
      part(7 * d, 9, d * step, 11, 17, 14, ink, 0.05 * step * d)
      part(7 * d, 4, d * step + 3, 12, 8, 16, timber)
    }
    part(0, 26, -10, 30, 32, 5, cloak, 0.22 + Math.sin(time * 4) * 0.13)
    part(0, 27, 0, 24, 25, 16, cloak)
    part(0, 21, 1, 26, 5, 18, timber)
    part(1, 21, 11, 6, 6, 2, gold)
    part(0, 36, 0, 29, 6, 20, main ? gold : metal)
    part(1, 49, 1, 24, 22, 22, skin)
    part(3, 44, 12.5, 5, 1.6, 2, '#98493a')
    part(-4, 38, 3, 25, 5, 18, main ? '#cf3036' : cloak)
    part(
      -16,
      34,
      -7,
      7,
      21,
      4,
      main ? '#cf3036' : cloak,
      0.5 + 0.21 * Math.sin(time * 4),
    )
    for (let d of [-1, 1]) {
      part(4 + d * 6, 50, 14, 1.5, 1.5, 1, '#fff9cf')
      part(12 * d, 48, 2, 4, 7, 6, skin)
      part(11 * d, 32, 9, 3, 4, 3, gold)
    }
    part(-2, 60, -1, 30, 10, 26, hair)
    part(-10, 51, -2, 9, 17, 24, hair)
    part(8, 55, 11, 13, 6, 4, hair, 0, -0.2)
    for (let d of [-1, 1]) {
      part(4 + d * 6, 49, 12.5, 3, 5, 2, enemy ? '#ff2519' : ink)
      part(16 * d, 33, 0, 10, 10, 17, enemy ? ink : metal)
      part(16 * d, 25, 4, 8, 12, 9, skin)
    }
    if (a.boss) {
      part(0, 64, 0, 34, 8, 29, gold)
      for (let d of [-1, 0, 1]) part(12 * d, 71, 10, 5, d ? 10 : 15, 6, gold)
    } else if ([2, 4, 7].includes(k)) {
      cylinder(x, scale * 63, z, 41 * scale, 4, 41 * scale, cloak)
      cone(
        x,
        scale * 76,
        z,
        32 * scale,
        28 * scale,
        32 * scale,
        cloak,
        0,
        0,
        0.14,
      )
    } else if ([0, 6, 8].includes(k)) {
      part(0, 61, 0, 31, 10, 27, metal)
      part(0, 69, 0, 5, 9, 25, cloak)
    }
    const swing = a.swing > 0 ? Math.sin(a.swing * 12) * 1.25 : 0
    const angle = 0.31 + swing
    if ([0, 4, 6].includes(k)) {
      part(-17, 26, 11, 19, 23, 6, ink)
      part(-17, 26, 15, 13, 18, 3, cloak)
      part(-17, 26, 17, 5, 9, 2, gold)
    }
    if ([2, 4, 5, 7].includes(k)) {
      part(20, 31, 9, 4, 56, 4, wood, 0, -swing * 0.35)
      put(
        'gem',
        x + turn * scale * (20 + 9 * swing),
        scale * (63 + Math.sin(time * 5) * 2),
        z + 9,
        14,
        19,
        14,
        '#6ffff7',
        0,
        time,
      )
    } else if (k === 1) {
      for (let d of [-1, 1])
        part(23, 27 + 10 * d, 11, 4, 24, 4, wood, 0, d * 0.48)
      part(17, 27, 11, 1, 42, 1, '#ffe8c3')
    } else {
      const len = k === 8 ? 54 : 31
      part(
        20 + (Math.sin(angle) * len) / 2,
        27 + (Math.cos(angle) * len) / 2,
        10,
        6,
        len,
        5,
        '#ecf8ff',
        0,
        -angle,
      )
      part(20, 27, 10, 15, 4, 7, gold, 0, -angle)
    }
    if (a.inv > 0) circle(x, z, 24, '#77dfff', 8)
    if (a.shield) circle(x, z, 185, '#58c8ff')
    if (!civil) {
      const name = main
        ? 'Você'
        : !enemy
          ? cast[a.id][0]
          : a.boss
            ? a.royal
              ? world.m.land[2]
              : wardens[world.m.r][world.m.ch]
            : a.role !== undefined
              ? tacticsBook[a.role][0]
              : ''
      mark(
        x,
        z,
        93 * scale,
        name,
        enemy ? '#ff8383' : main ? '#81ffd5' : '#ccedff',
        a.hp / a.max,
      )
    }
  }
  function animal(x, z, coat, size, t, beast = -1) {
    shadow(x, z, 50 * size)
    const bob = Math.sin(5 * t + x) * 2
    const body = (dx, y, dz, sx, sy, sz, c, rx = 0, ry = 0, rz = 0) =>
      box(
        x + dx * size,
        (y + bob) * size,
        z + dz * size,
        sx * size,
        sy * size,
        sz * size,
        c,
        rx,
        ry,
        rz,
      )
    for (const d of [-1, 1]) {
      for (const q of [-1, 1])
        body(10 * d, 8, 11 * q, 7, 15, 8, ink, Math.sin(t * 7) * d * q * 0.32)
      body(10 * d, 37, 14, 6, 10, 6, coat, 0, 0, -d * 0.25)
      if (beast === 0) body(15 * d, 46, 11, 4, 29, 4, gold, 0, 0, -d * 0.45)
      if (beast === 3 || beast === 4)
        body(
          d * 27,
          27,
          -2,
          43,
          6,
          28,
          beast === 3 ? metal : '#cb77ff',
          0,
          0,
          d * Math.sin(t * 6) * 0.55,
        )
      if (beast === 2) body(d * 24, 18, 21, 15, 10, 18, '#ff7444')
    }
    body(0, 19, 0, 28, 19, 36, coat)
    if (beast === 5) body(0, 28, 11, 37, 33, 16, '#bc5021')
    body(0, 28, 16, 24, 19, 20, coat)
    for (let d of [-1, 1])
      body(6 * d, 30, 27, 4, 4, 2, beast >= 0 ? '#ffcc1b' : ink)
    body(0, 24, 28, 12, 6, 7, ink)
    for (let j = 0; j < (beast === 1 ? 6 : 2); j++)
      body(Math.sin(t * 4 + j) * 6, 22 + j * 4, -18 - j * 7, 9, 10, 12, coat)
  }

  function pine(x, z, d, p) {
    shadow(x, z, 75 * d)
    cylinder(x, 21 * d, z, 14 * d, 42 * d, 14 * d, timber)
    const lean = Math.sin(time * 1.8 + x) * 0.045
    for (let i = 0; i < 3; i++) {
      const w = (85 - i * 17) * d
      cone(
        x + lean * i * 35,
        (48 + i * 25) * d,
        z,
        w,
        65 * d,
        w,
        p[i + 5],
        0,
        0,
        lean,
      )
    }
  }
  function castle(x, z, p) {
    for (let d of [-1, 1]) {
      const tx = x + d * 102
      cylinder(tx, 72, z, 78, 146, 78, '#a1a5ab')
      for (let y of [12, 126, 146]) cylinder(tx, y, z, 86, 10, 86, '#636481')
      cone(tx, 194, z, 99, 98, 99, p[5])
      cone(tx, 242, z, 20, 24, 20, gold)
      box(tx, 81, z + 39, 11, 38, 5, ink)
      box(x + d * 57, 63, z, 45, 126, 48, '#898b9a')
      box(x + d * 55, 94, z + 28, 22, 56, 3, '#ae3050')
      box(x + d * 55, 107, z + 31, 14, 14, 2, gold, 0, 0, 0.78)
    }
    box(x, 123, z, 150, 34, 63, '#b0afaf')
    for (let i = -3; i <= 3; i++) box(x + 22 * i, 148, z, 15, 20, 42, '#dad3bf')
    box(x, 52, z - 10, 74, 104, 17, timber)
    for (let i = -3; i <= 3; i++) box(x + i * 10, 52, z, 5, 98, 7, ink)
    put('gem', x, 123, z + 40, 34, 37, 18, gold, 0, time)
  }
  function cabin(x, z, r, shop = false) {
    const tile = [
      '#b44d32',
      '#1a7088',
      '#ae5524',
      '#61728c',
      '#72406d',
      '#a2562a',
    ][r]
    shadow(x, z, 168)
    box(x, 42, z, 126, 84, 91, '#efd1a2')
    put('roof', x, 108, z, 218, 70, 166, tile)
    for (let d of [-1, 1]) {
      box(x + d * 57, 45, z + 45, 8, 90, 7, timber)
      box(x + 39 * d, 48, z + 46, 23, 25, 5, '#ffdf73')
      box(x + 39 * d, 48, z + 50, 3, 27, 3, timber)
      box(x + 39 * d, 48, z + 50, 25, 3, 3, timber)
    }
    box(x, 29, z + 46, 31, 58, 6, timber)
    if (shop)
      for (let i = -4; i <= 4; i++)
        box(
          x + i * 16,
          76,
          z + 62,
          16,
          6,
          44,
          i % 2 ? '#ffdfac' : '#b3393d',
          0.36,
        )
  }
  function groundTiles(r, w, h, seed) {
    const p = palettes[r],
      rand = rng(seed)
    box(w / 2, -11, h / 2, w + 1400, 20, h + 1200, p[0])
    for (let i = 0; i < 460; i++) {
      const x = rand() * (w + 450) - 225,
        z = rand() * (h + 330) - 165
      if (kind === 'field' && Math.abs(x - river(world, z)) < 95) continue
      const size = 3 + rand() * 26
      box(x, -0.55, z, size, 1.5, size * 0.69, i % 2 ? p[1] : p[2], 0, rand())
      if (i % 4 === 0) cone(x, 3, z, 6, 11, 6, i % 12 ? p[6] : '#ffcd67')
    }
  }
  function combat(target, b) {
    if (!init() || gpu.getContext().isContextLost()) return false
    const p = palettes[b.m.r],
      r = b.m.r
    if (closeView)
      startFrame(
        target,
        b,
        'arena',
        b.p.x,
        b.p.y - 8,
        innerWidth < 641 ? 970 : 825,
        p[1],
      )
    else startFrame(target, b, 'arena', 540, 407, 1460, p[1])
    groundTiles(r, 1080, 760, 468 + r)
    // Margem do campo, colunas e portal do objetivo.
    const palace = b.m.k === 5 || s.post === 5
    if (palace) {
      box(540, -0.5, 380, 1098, 1.7, 780, '#576174')
      for (let i = 0; i < 15; i++)
        for (let j = 0; j < 11; j++)
          box(
            15 + i * 75,
            0.34,
            8 + j * 75,
            73,
            0.4,
            73,
            (i + j) % 2 ? '#717b88' : '#737885',
          )
      box(540, 0.74, 380, 195, 0.35, 770, '#933a55')
      for (let d of [-1, 1]) box(540 + 92 * d, 1, 380, 5, 0.23, 770, gold)
    }
    for (let d of [-1, 1]) {
      box(540 + d * 548, 0, 380, 14, 6, 770, p[3])
      box(540, 0, 380 + d * 387, 1100, 6, 14, p[3])
      for (let i = 0; i < 13; i++) {
        let x = 540 + d * (588 + 36 * Math.sin(i * 378)),
          z = i * 75 - 50
        pine(x, z, 0.84 + Math.sin(i) * 0.22, p)
        if (i > 2 && i < 10) pine(540 + d * (i - 1) * 82, -75, 0.91, p)
      }
    }
    castle(540, -76, p)
    for (let a of b.walls) {
      const size = a.r * 2
      shadow(a.x, a.y, size + 14)
      if (palace) {
        cylinder(a.x, 33, a.y, size * 0.73, 66, size * 0.73, '#aea5a3')
        for (let y of [7, 66]) box(a.x, y, a.y, size, 12, size, metal)
        put(
          'gem',
          a.x,
          85 + Math.sin(time * 4) * 4,
          a.y,
          21,
          30,
          21,
          gold,
          0,
          time,
        )
      } else if (r === 2 || r === 4)
        put('gem', a.x, 19, a.y, size, 86, size, p[6], 0.22, 0.5, 0.1)
      else if (a.x % 3 < 1.6) pine(a.x, a.y, size / 97, p)
      else boulder(a.x, 12, a.y, size, 44, size, '#71817a')
    }
    for (let a of b.animals)
      animal(
        a.x,
        a.y,
        a.wolf ? '#68535f' : '#eacaa4',
        a.wolf ? 0.56 : 0.36,
        time,
      )
    for (let a of b.plants) {
      cone(a.x, 9, a.y, 12, 20, 12, '#ebc940')
      circle(a.x, a.y, 11, '#ffcd67')
    }
    if (![3, 5].includes(b.type))
      for (const [i, n] of b.nodes.entries()) {
        const color = n.open
          ? '#6cffba'
          : b.type === 4 && b.done !== i
            ? '#a3acbb'
            : '#ffd65e'
        circle(n.x, n.y, 61, color)
        if (n.open) continue
        if (b.type === 0) {
          cylinder(n.x, 6, n.y, 49, 12, 49, ink)
          put(
            'gem',
            n.x,
            45 + Math.sin(time * 3) * 6,
            n.y,
            42,
            68,
            42,
            '#c14ffa',
            0,
            time,
          )
        }
        mark(
          n.x,
          n.y,
          b.type === 0 ? 93 : 36,
          b.type === 0
            ? 'Cristal'
            : b.type === 1
              ? 'SOS'
              : b.type === 2
                ? Math.ceil(5 - n.charge) + ' s'
                : String(i + 1),
          color,
          b.type === 0 ? n.hp / Math.ceil(100 * power(s)) : null,
        )
      }
    // Uma trilha no chão aponta para o próximo alvo, mesmo com a câmera aproximada.
    const goalNode = ![3, 5].includes(b.type) && b.nodes.find((n) => !n.open)
    if (goalNode) {
      const len = dist(b.p, goalNode),
        dx = (goalNode.x - b.p.x) / (len || 1),
        dz = (goalNode.y - b.p.y) / (len || 1)
      for (let d = 34 + ((time * 44) % 31); d < len - 56; d += 31) {
        put(
          'gem',
          b.p.x + dx * d,
          8,
          b.p.y + dz * d,
          10,
          7,
          17,
          '#fff08f',
          0,
          Math.atan2(dx, dz),
        )
      }
      if (len > 70)
        put(
          'gem',
          goalNode.x,
          (b.type === 0 ? 130 : 70) + 8 * Math.sin(time * 4),
          goalNode.y,
          24,
          33,
          24,
          '#ffdf41',
          0,
          time * 2,
        )
    }
    if (b.crossing && b.cart) cart(b.cart.x, b.cart.y)
    for (const z of b.zones) {
      put('disk', z.x, 3, z.y, 2 * z.r, 1, 2 * z.r, '#ff351b')
      circle(z.x, z.y, z.r, '#ff5134', 4)
      circle(z.x, z.y, z.r * limit(1 - z.t / z.total, 0.01, 1), '#ffbf64', 5)
    }
    for (const z of b.pulses) circle(z.x, z.y, 218, '#ffef87')
    for (let a of [...b.party, ...b.enemies]) {
      if (a.hp <= 0) continue
      if (a.species !== undefined) {
        animal(
          a.x,
          a.y,
          palettes[a.species][6],
          a.boss ? 2.4 : 1.24,
          time,
          a.species,
        )
        mark(
          a.x,
          a.y,
          a.boss ? 151 : 85,
          a.boss ? gameHunts[a.species][0] : hunters[a.species][0],
          '#ff867f',
          a.hp / a.max,
        )
      } else hero(a, a === b.p)
      if (a === b.lock) circle(a.x, a.y, 37, '#ffdb4b')
      if (a.root > 0) circle(a.x, a.y, 25, '#73ecff', 15)
    }
    for (let f of b.fx) {
      if (f.to) {
        let k = 1 - f.t / 0.18
        boulder(
          f.x + (f.to.x - f.x) * k,
          34,
          f.y + (f.to.y - f.y) * k,
          13,
          13,
          13,
          f.color,
        )
      } else if (f.label) mark(f.x, f.y, 95 + (1 - f.t) * 26, f.label, f.color)
      else circle(f.x, f.y, Math.max(2, f.r * (1 - f.t * 2)), f.color, 8)
    }
    if (b.rune && time - b.rune.start < 0.75)
      for (let i = 0; i < 10; i++)
        put(
          'gem',
          b.rune.x + Math.cos(i * 0.628 + time * 2) * 100,
          24,
          b.rune.y + Math.sin(i * 0.628 + time * 2) * 100,
          14,
          38,
          14,
          '#cb9cff',
          0,
          time,
        )
    draw()
    return true
  }
  function cart(x, z) {
    box(x, 24, z, 77, 26, 44, wood)
    for (let d of [-1, 1])
      cylinder(x + 25 * d, 14, z + 24, 30, 7, 30, ink, 1.57)
    for (let i = -3; i <= 3; i++)
      box(x + 12 * i, 48, z, 12, 26, 49, i % 2 ? '#ffdf9d' : '#b5353b')
  }
  function outside(c, f) {
    if (!init() || gpu.getContext().isContextLost()) return false
    const [x, z] = [limit(f.x, 375, 1525), limit(f.y, 208, 1030)],
      p = palettes[f.r]
    startFrame(c, f, 'field', f.x, f.y - 14, 595, p[0])
    groundTiles(f.r, 1900, 1240, 91 + f.r)
    box(950, -0.1, 640, 2170, 1, 81, p[3])
    for (let j = -12; j < 62; j++) {
      const y = j * 25,
        v = river(f, y)
      box(v, 0.25, y, 163, 1, 26, '#2483b2')
      box(v + 57 * Math.sin(time + j * 43), 1.2, y, 26, 1, 3, '#65dbdd')
    }
    for (let i = -9; i <= 9; i++)
      box(960 + i * 17, 3, 640, 16, 6, 112, i % 2 ? wood : '#ce925f')
    for (let d of [-1, 1]) {
      box(960, 18, 640 + d * 56, 330, 6, 6, timber)
      for (let i = -2; i <= 2; i++)
        box(960 + 79 * i, 12, 640 + d * 56, 8, 31, 8, timber)
    }
    for (let tree of f.woods)
      if (
        Math.abs(tree.x - x) < 750 &&
        Math.abs(tree.y - z) < 570 &&
        dist(tree, f) > 89
      )
        pine(tree.x, tree.y, tree.size, p)
    for (const a of f.folk) {
      const tx = a.x + Math.sin(time * 0.42 + a.phase) * 83,
        tz = a.y + Math.cos(time * 0.62 + a.phase) * 26
      if (Math.abs(tx - river(f, tz)) < 85) continue
      if (a.c % 2) animal(tx, tz, '#f1d9bb', 0.55, time)
      else hero({ x: tx, y: tz, walk: time, c: a.c }, false, true)
    }
    for (const a of f.places) {
      const x = a.x,
        z = a.y,
        k = a.type
      let name = {
        well: 'Fonte',
        gate: 'Campanha',
        hunt: 'Caçada',
        lodge: 'Pousada',
        mail: 'Mensageiro',
        ruin: 'Ruínas',
        caravan: 'Caravana',
        trace: 'Pista',
      }[k]
      let height = 83
      if (k === 'vendor' || k === 'lodge') {
        cabin(x, z, f.r, k === 'vendor')
        height = 147
        if (k === 'vendor') name = vendors[f.r][a.id]
      } else if (k === 'npc' || k === 'mail') {
        if (k === 'npc' && s.team.includes(a.id)) continue
        hero({ ...a, c: k === 'npc' ? cast[a.id][1] : 7 }, false, true)
        if (k === 'npc') name = cast[a.id][0]
      } else if (k === 'well') {
        cylinder(x, 17, z, 90, 34, 90, '#898582')
        cylinder(x, 35, z, 76, 3, 76, '#41c0ec')
      } else if (k === 'chest') {
        name = s.relics.includes(a.id) ? 'Vazio' : 'Relíquia'
        box(x, 18, z, 50, 36, 32, timber)
        box(x, 23, z, 52, 7, 34, gold)
        height = 56
      } else if (k === 'gate') {
        castle(x, z, p)
        height = 195
      } else if (k === 'caravan') cart(x, z)
      else if (k === 'hunt') {
        animal(x, z, p[6], 2.2, time, f.r)
        height = 131
      } else {
        cylinder(x, 18, z, 51, 36, 51, metal)
        put(
          'gem',
          x,
          67 + 6 * Math.sin(time * 3),
          z,
          36,
          57,
          36,
          k === 'trace' ? '#ff62aa' : '#ad66f4',
          0,
          time,
        )
        height = 116
      }
      mark(x, z, height, name)
    }
    for (const [i, id] of s.team.entries()) {
      const a = f.trail[(i + 1) * 7] || { x: 385 - i * 43, y: 666 }
      hero({ ...a, c: cast[id][1], walk: f.walk }, false, true)
    }
    hero({ ...f, c: s.c }, true, true)
    if (f.target) circle(f.target.x, f.target.y, 21, '#fffcc0', 9)
    draw()
    return true
  }

  function interior(c, r) {
    if (!init() || gpu.getContext().isContextLost()) return false
    startFrame(c, r, 'house', 480, 246, 1020, '#182635')
    const cloth = furnishing[s.decor || 0]
    for (let j = 0; j < 18; j++)
      for (let i = 0; i < 7; i++)
        box(
          i * 144 + 36 * (j % 2),
          -5,
          j * 30 + 15,
          142,
          10,
          29,
          (i + j) % 2 ? '#ac623a' : '#b77a46',
        )
    box(480, 75, 89, 940, 150, 16, '#deab72')
    box(480, 152, 89, 960, 15, 28, timber)
    for (let i = 0; i < 8; i++) box(30 + i * 130, 77, 100, 14, 155, 17, timber)
    box(284, 88, 107, 103, 84, 6, '#7ed9de')
    for (let d of [-1, 1]) box(284 + d * 34, 88, 113, 6, 89, 8, wood)
    box(284, 88, 112, 107, 6, 9, wood)
    box(480, 0.2, 334, 328, 1, 190, cloth)
    box(480, 0.9, 334, 310, 1, 172, gold)
    box(480, 1.6, 334, 304, 1, 166, cloth)
    box(180, 18, 255, 178, 36, 150, timber)
    box(180, 38, 255, 166, 16, 147, '#fff1d2')
    box(180, 49, 279, 169, 12, 97, cloth)
    for (let d of [-1, 1]) box(180 + 40 * d, 51, 205, 69, 12, 36, '#fff7db')
    box(438, 59, 173, 152, 117, 60, timber)
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 12; i++)
        box(
          374 + i * 11.5,
          22 + j * 35,
          205,
          10,
          26,
          11,
          classes[(i + j * 4) % 9][1],
        )
    box(773, 50, 181, 173, 100, 73, '#8b7163')
    box(773, 36, 216, 114, 72, 9, ink)
    for (let j = -3; j <= 3; j++)
      cone(
        773 + j * 12,
        29,
        229,
        26,
        48 + 24 * Math.sin(time * 8 + j),
        25,
        j % 2 ? gold : '#e74619',
      )
    box(654, 49, 409, 211, 12, 88, wood)
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        box(654 + i * 90, 23, 409 + j * 32, 12, 46, 12, timber)
    for (let i of [-1, 1]) cylinder(654 + i * 59, 56, 409, 37, 5, 37, '#ffefdc')
    cylinder(654, 70, 409, 15, 31, 15, '#ffedad')
    cone(654, 94, 409, 12, 21, 12, gold)
    box(166, 28, 454, 110, 56, 65, timber)
    box(166, 39, 454, 112, 7, 67, gold)
    for (let a of furniture)
      mark(
        a.x,
        a.y,
        a.name === 'Estante' || a.name === 'Lareira' ? 137 : 80,
        a.name,
      )
    if (s.spouse >= 0) {
      hero({ ...r.spouse, c: cast[s.spouse][1] }, false, true)
      mark(r.spouse.x, r.spouse.y, 87, cast[s.spouse][0])
    }
    animal(r.cat.x, r.cat.y, '#e79c45', 0.7, time)
    hero({ ...r, c: s.c }, true, true)
    draw()
    return true
  }
  function screenTarget(b, x, y) {
    let best = 48,
      result = null
    for (const a of b.enemies) {
      const v = project(a.x, a.y, a.boss ? 55 : 30)
      const d = Math.hypot(x - v.x, y - v.y)
      if (d < best) {
        best = d
        result = a
      }
    }
    return result
  }
  function plaza(c, f) {
    if (!init() || gpu.getContext().isContextLost()) return false
    const r = f.r,
      p = palettes[r],
      rand = rng(726 + r)
    const accent = [
      '#d34439',
      '#147da6',
      '#b95423',
      '#4056a4',
      '#992b64',
      '#d89735',
    ][r]
    startFrame(
      c,
      f,
      'city',
      f.x,
      f.y - 22,
      f.wide ? 1080 : c.width < 760 ? 690 : 560,
      '#97cce0',
    )
    box(540, -16, 355, 2300, 25, 1670, '#1885a5')
    for (let i = 0; i < 120; i++)
      box(
        rand() * 1660 - 240 + Math.sin(time + i) * 12,
        0,
        rand() * 1060 - 130,
        14 + rand() * 36,
        1,
        2,
        '#73d4ca',
      )
    box(550, -10, 342, 1060, 20, 601, p[0])
    const tile = [
      '#c2a586',
      '#b2b7b4',
      '#db9b62',
      '#c8d4e6',
      '#9c8ca3',
      '#dbc6a0',
    ][r]
    for (let j = 0; j < 20; j++)
      for (let i = 0; i < 24; i++) {
        const x = 54 + i * 42 + (j % 2) * 20,
          z = 146 + j * 25
        const shade = rand()
        if (Math.abs(x - f.x) > 630 || Math.abs(z - f.y) > 490) continue
        box(
          x,
          0.15,
          z,
          41,
          1,
          24,
          j === 5 || j === 15 || i === 12
            ? '#886659'
            : shade < 0.66
              ? tile
              : shade < 0.86
                ? '#baa897'
                : '#d5bc94',
        )
      }
    for (let i = 0; i < 4; i++)
      circle(525, 432, 56 + i * 8, i % 2 ? '#93623d' : '#ffe09b', 1 + i * 0.05)
    castle(570, 87, p)
    // Emblema e jardins locais na entrada do palácio.
    for (const x of [415, 705]) {
      cylinder(x, 10, 165, 66, 22, 66, timber)
      for (let j = 0; j < 12; j++) {
        const a = (j * Math.PI) / 6
        boulder(
          x + 23 * Math.sin(a),
          24,
          165 + 23 * Math.cos(a),
          18,
          16,
          18,
          j % 2 ? accent : '#ffdc78',
        )
      }
      if (r === 0) {
        cylinder(x, 46, 165, 10, 72, 10, wood)
        boulder(x, 94, 165, 73, 70, 73, '#5e923e')
        for (let j = 0; j < 5; j++)
          boulder(
            x + 25 * Math.sin(j * 2),
            91 + Math.cos(j * 2) * 21,
            190,
            12,
            12,
            12,
            '#e13229',
          )
      } else if (r === 1) {
        cylinder(x, 57, 165, 6, 97, 6, timber)
        put('spire', x + 13, 78, 165, 35, 60, 8, '#ffedc1', 0, 0, 0.3)
        boulder(x, 34, 165, 80, 24, 36, wood)
      } else if (r === 2) {
        for (let j = 0; j < 8; j++)
          cone(
            x + rand() * 15 - 7,
            50,
            165 + rand() * 12,
            21,
            53 + 17 * Math.sin(6 * time + j),
            21,
            j % 2 ? '#ffdf51' : '#ff6b20',
          )
      } else if (r === 3) {
        for (let j = -1; j <= 1; j++)
          put(
            'gem',
            x + j * 17,
            55,
            165,
            21,
            92 - 30 * Math.abs(j),
            25,
            '#98ebff',
            0,
            time * 0.4,
            -j * 0.36,
          )
      } else if (r === 4) {
        boulder(x, 63, 165, 54, 75, 33, '#ffe6c2')
        for (let d of [-1, 1])
          box(x + d * 10, 69, 181, 13, 6, 4, ink, 0, 0, 0.29 * d)
      } else {
        cylinder(x, 54, 165, 32, 70, 32, '#f1cb84')
        put(
          'gem',
          x,
          112 + 4 * Math.sin(time * 4),
          165,
          38,
          46,
          38,
          '#fff991',
          0,
          time,
        )
      }
    }
    for (const x of [105, 258, 397, 746, 894, 1044]) {
      cabin(x, 92, r, x === 258 || x === 894)
      box(x + 35, 118, 80, 19, 67, 22, timber)
      for (let j = 0; j < 4; j++) {
        const u = (time * 0.4 + j / 4) % 1
        boulder(
          x + 35 + u * 26,
          150 + u * 60,
          80,
          12 + u * 9,
          15,
          15,
          '#e9e2cd',
        )
      }
      for (let d of [-1, 1]) {
        box(x + d * 42, 30, 149, 36, 9, 13, wood)
        for (let k = -1; k <= 1; k++)
          boulder(
            x + d * 42 + k * 10,
            39,
            150,
            12,
            12,
            13,
            k ? accent : '#fff2b6',
          )
      }
    }
    for (let i = 0; i <= 20; i++) {
      const x = 30 + 52 * i
      box(x, 13, 638, 49, 26, 14, timber)
      if (i % 2 === 0) cylinder(x, 22, 638, 14, 50, 14, wood)
    }
    for (const x of [48, 1058])
      for (const z of [225, 370, 566]) {
        if (z === 370 || r === 3) pine(x, z, 1, p)
        else {
          cylinder(x, 50, z, 16, 100, 16, timber)
          for (let j = 0; j < 6; j++)
            boulder(
              x + 30 * Math.sin(j * 2),
              105 + Math.sin(time + j) * 2 + j * 4,
              z + 29 * Math.cos(j * 2),
              72,
              68,
              68,
              j % 2 ? p[5] : p[6],
            )
        }
      }
    for (let i = 0; i < 21; i++) {
      const x = 76 + i * 48
      put(
        'spire',
        x,
        133 + Math.cos(i * 0.61) * 10,
        177 + Math.sin(time * 2 + i) * 4,
        25,
        37,
        5,
        i % 2 ? accent : '#ffe891',
        Math.PI,
      )
    }
    for (let i = 0; i < 4; i++) {
      const x = 521 + 376 * Math.sin(time * 0.2 + i * 1.65),
        z = 326 + 82 * i
      if (Math.hypot(f.x - x, f.y - z) < 62) continue
      if (i === 1) animal(x, z, '#f5be6c', 0.5, time)
      else
        hero(
          {
            x,
            y: z,
            c: (i + 2 + r) % 9,
            walk: time,
            dir: Math.sign(Math.cos(time * 0.2 + i * 1.65)),
          },
          false,
          true,
        )
    }
    for (const a of f.places) {
      const { x, y: z, i } = a
      if (i >= 10 && i < 13) {
        cylinder(x, 44, z, 7, 88, 7, timber)
        box(x, 86, z, 23, 28, 23, shown(f, a) || !f.q[2] ? ink : '#ffe487')
        cone(x, 110, z, 41, 20, 41, accent)
      }
      if (!shown(f, a)) continue
      if (i === 13) {
        hero({ x, y: z - 30, c: 4 }, false, true)
        box(x, 16, z, 102, 32, 32, wood)
        for (let d of [-1, 1]) box(x + 49 * d, 52, z - 38, 5, 104, 5, timber)
        for (let k = -4; k <= 4; k++) {
          box(
            x + k * 13,
            105,
            z - 36,
            13,
            5,
            54,
            k % 2 ? accent : '#ffedc6',
            0.2,
          )
          for (let j = -1; j <= 1; j++)
            boulder(
              x + k * 10,
              37,
              z + j * 10,
              10,
              10,
              10,
              ['#b32f30', '#ffa92c', '#78ac3e'][j + 1],
            )
        }
      } else if (i < 3 || i === 5 || i === 6)
        hero(
          { ...a, c: i === 6 ? cast[0][1] : (r * 3 + i + 1) % 9 },
          false,
          true,
        )
      else if (i === 4) cart(x, z)
      else if (i >= 7 && i < 10)
        put('gem', x, 26 + 4 * Math.sin(time * 3), z, 26, 40, 26, gold, 0, time)
      if (i === 6) hero({ x: x - 42, y: z, c: cast[1][1] }, false, true)
      const pin = i === f.pin
      if (pin || f.focus === a)
        circle(x, z, 32 + Math.sin(time * 4) * 3, '#ffe581')
      if (dist(f, a) < (c.width < 760 ? 185 : 300) || pin || f.wide)
        mark(
          x,
          z,
          i >= 10 ? 130 : i >= 7 ? 59 : 100,
          (i < 3 ? (f.q[i] === 0 ? '!  ' : f.q[i] === 8 ? '✓  ' : '') : '') +
            a.name,
          pin ? '#ffe679' : '#fff9ed',
        )
    }
    const dst = f.target || f.places[f.pin],
      len = dist(f, dst)
    for (let n = 34 + ((time * 42) % 23); n < len - 36; n += 23)
      put(
        'gem',
        f.x + ((dst.x - f.x) * n) / len,
        5,
        f.y + ((dst.y - f.y) * n) / len,
        8,
        6,
        8,
        '#ffe688',
      )
    hero({ ...f, c: s.c }, true, true)
    for (let j = 0; j < 50; j++) {
      const t = time * 0.27 + j * 3.17
      box(
        (j * 243 + Math.sin(t) * 55) % 1060,
        155 - ((time * 26 + j * 71) % 150),
        150 + ((j * 197) % 460),
        5,
        2,
        4,
        r === 3 ? '#ffffff' : '#ffd674',
        t,
        t,
        0,
      )
    }
    draw()
    return true
  }
  return { plaza, combat, outside, interior, pick, project, screenTarget }
})()
