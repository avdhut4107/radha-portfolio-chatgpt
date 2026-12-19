import {
  WebGLRenderer,
  OrthographicCamera,
  Scene,
  Group,
  Vector3,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  Shape,
  ExtrudeGeometry,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// All dimensions use the same 640-unit square as the illustration's flight path.
export function mount(host, still) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const scene = new Scene()
  const camera = new OrthographicCamera(0, 640, 640, 0, 1, 2000)
  camera.position.z = 900
  const sun = new DirectionalLight(0xfff6e6, 2.3)
  sun.position.set(-4, 8, 6)
  const rim = new DirectionalLight(0xfff8d5, 1.45)
  rim.position.set(5, 3, -4)
  scene.add(sun, rim, new HemisphereLight(0xffffff, 0xbcd0ad, 1.9))
  const pieces = []
  const materials = new Map()
  function piece(x, y, roll, yaw, tilt, range) {
    const group = new Group()
    scene.add(group)
    pieces.push({ group, x, y: 640 - y, roll, yaw, tilt, range })
    return group
  }
  function add(parent, geometry, color, x, y, z) {
    if (!materials.has(color))
      materials.set(color, new MeshStandardMaterial({ color, roughness: 0.42 }))
    const mesh = new Mesh(geometry, materials.get(color))
    mesh.position.set(x, y, z)
    parent.add(mesh)
    return mesh
  }
  const block = (parent, w, h, d, r, color, x = 0, y = 0, z = 0) =>
    add(parent, new RoundedBoxGeometry(w, h, d, 5, r), color, x, y, z)
  const dot = (g, r, c, x, y, z) => add(g, new SphereGeometry(r, 24, 16), c, x, y, z)

  const key = piece(93, 168, 0.25, -0.34, 0.19, 15)
  block(key, 93, 83, 30, 14, 0x10894b)
  for (const side of [-1, 1]) {
    for (const dir of [-1, 1]) {
      const bar = block(key, 23, 7, 6, 3, 0xf7ffeb, side * 22, dir * 6.1, 16)
      bar.rotation.z = -dir * side * 0.73
    }
  }
  block(key, 7, 44, 6, 3, 0xf7ffeb, 0, 0, 16).rotation.z = -0.42
  const figma = piece(523, 104, -0.25, 0.44, 0.15, 20)
  block(figma, 77, 84, 27, 13, 0xfffcf3)
  const colors = [0xf04621, 0xf47d6c, 0x9646ec, 0x0ca8ed, 0x0aba77]
  for (let i = 0; i < 5; i++) {
    const x = i % 2 ? 9 : -9,
      y = 18 - Math.floor(i / 2) * 18
    const color = colors[i]
    dot(figma, 9, color, x, y, 14).scale.z = 0.33
    if (i < 3) block(figma, 9.3, 18, 3, 0.6, color, x / 2, y, 15.3)
  }
  const cursor = piece(572, 270, -0.08, 0.38, -0.23, 26)
  const shape = new Shape()
  shape.moveTo(-27, 32)
  for (const [x, y] of [
    [-15, -22],
    [-4, -10],
    [10, -32],
    [20, -25],
    [6, -4],
    [26, -1],
  ])
    shape.lineTo(x, y)
  shape.closePath()
  add(
    cursor,
    new ExtrudeGeometry(shape, {
      depth: 10,
      bevelEnabled: true,
      bevelThickness: 4,
      bevelSize: 4,
      bevelSegments: 5,
    }),
    0xffbf23,
    0,
    0,
    0,
  )
  for (const [x, y, r, c] of [
    [143, 78, 8, 0xffc633],
    [45, 337, 10, 0xa5d948],
    [610, 210, 6, 0x72c261],
    [473, 560, 7, 0xffb426],
  ])
    dot(piece(x, y, 0, 0, 0, 18), r, c, 0, 0, 0)
  const target = new Vector3(),
    current = new Vector3()
  let frame = 0,
    visible = false,
    last = 0
  function draw(ms) {
    if (visible && !still) frame = requestAnimationFrame(draw)
    if (ms && ms - last < 1000 / 40) return
    last = ms
    const t = ms / 1000
    current.lerp(target, 0.1)
    pieces.forEach(({ group, x, y, roll, yaw, tilt, range }, i) => {
      const phase = t * 1.4 + i * 2.6
      group.position.set(x + current.x * range, y + current.y * range + Math.sin(phase) * 7, 50)
      group.rotation.set(
        tilt - current.y * 0.33 + Math.sin(phase) * 0.09,
        yaw + current.x * 0.4 + Math.cos(phase) * 0.13,
        roll + Math.sin(phase) * 0.07,
      )
    })
    renderer.render(scene, camera)
  }
  function resize() {
    const size = Math.min(1280, host.clientWidth * Math.min(devicePixelRatio, 2))
    renderer.setSize(size, size, false)
    draw(0)
  }
  function pointer(e) {
    const b = host.getBoundingClientRect()
    target.set(
      Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1)),
      1 - (2 * (e.clientY - b.top)) / b.height,
      0,
    )
  }
  const view = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    visible = entry.isIntersecting
    if (visible && !still) frame = requestAnimationFrame(draw)
  })
  const sizeWatch = new ResizeObserver(() => {
    cancelAnimationFrame(frame)
    resize()
  })
  host.append(canvas)
  resize()
  canvas.setAttribute('aria-hidden', 'true')
  host.classList.add('rendered')
  if (!still) window.addEventListener('pointermove', pointer)
  sizeWatch.observe(host)
  view.observe(host)
  return () => {
    cancelAnimationFrame(frame)
    view.disconnect()
    sizeWatch.disconnect()
    window.removeEventListener('pointermove', pointer)
    host.classList.remove('rendered')
    scene.traverse((item) => item.geometry?.dispose())
    materials.forEach((m) => m.dispose())
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
  }
}
