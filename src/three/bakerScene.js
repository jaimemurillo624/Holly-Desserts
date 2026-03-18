import * as THREE from 'three'

// ─────────────────────────────────────────────
// ESTADO
// ─────────────────────────────────────────────
let renderer, scene, camera, clock, animationId
let bread, rollingPin, flourParticles

// ─────────────────────────────────────────────
// COLORES
// ─────────────────────────────────────────────
const C = {
  dough: 0xf0e0c0,
  doughDark: 0xc0a870,

  woodMedium: 0xc0a880,
  woodDark: 0x8b6b4b,

  counterTop: 0xe8e4e0,
  counterBody: 0x2c2c2c,

  flour: 0xfaf6f0,
}

// ─────────────────────────────────────────────
// MATERIAL
// ─────────────────────────────────────────────
function mat(color, rough = 0.7) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: rough,
    metalness: 0,
  })
}

// ─────────────────────────────────────────────
// 🥖 PAN
// ─────────────────────────────────────────────
function buildBread() {
  const g = new THREE.Group()

  const geo = new THREE.SphereGeometry(0.45, 100, 75)
  const pos = geo.attributes.position

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i)
    let y = pos.getY(i)
    let z = pos.getZ(i)

    const noise =
      Math.sin(x * 10) * 0.01 +
      Math.cos(z * 8) * 0.01

    pos.setXYZ(i, x * 1.5, y * 0.6 + noise, z * 0.9)
  }

  geo.computeVertexNormals()

  const body = new THREE.Mesh(geo, mat(C.dough, 0.9))
  body.castShadow = true
  g.add(body)

  const cut = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.05, 0.05),
    mat(C.doughDark, 0.6)
  )
  cut.position.set(0, 0.15, 0)
  cut.rotation.z = Math.PI * 0.2
  g.add(cut)

  const cut2 = cut.clone()
  cut2.scale.set(0.7, 1, 1)
  cut2.position.set(0, 0.18, 0.08)
  g.add(cut2)

  return g
}

// ─────────────────────────────────────────────
// 🪵 RODILLO
// ─────────────────────────────────────────────
function buildRollingPin() {
  const g = new THREE.Group()

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.06, 1, 100),
    mat(C.woodMedium, 0.6)
  )
  body.rotation.z = Math.PI / 2
  body.castShadow = true
  g.add(body)

  const handleGeo = new THREE.CylinderGeometry(0.05, 0.04, 0.4, 32)
  const handleMat = mat(C.woodDark, 0.5)

  const left = new THREE.Mesh(handleGeo, handleMat)
  left.rotation.z = Math.PI / 2
  left.position.x = -0.6

  const right = left.clone()
  right.position.x = 0.6

  g.add(left, right)

  return g
}

// ─────────────────────────────────────────────
// 🧱 ENCIMERA
// ─────────────────────────────────────────────
function buildCounter() {
  const g = new THREE.Group()

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.5, 1.75),
    mat(C.counterBody, 0.8)
  )
  base.position.y = -0.2
  g.add(base)

  const top = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.05, 2.2),
    mat(C.counterTop, 0.4)
  )
  top.receiveShadow = true
  g.add(top)

  return g
}

// ─────────────────────────────────────────────
// 🌫️ HARINA (PARTÍCULAS)
// ─────────────────────────────────────────────
function buildFlourParticles() {
  const geo = new THREE.BufferGeometry()
  const count = 200

  const positions = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 2
    positions[i * 3 + 1] = Math.random() * 0.5
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

  const matPoints = new THREE.PointsMaterial({
    color: C.flour,
    size: 0.02,
    transparent: true,
    opacity: 0.8,
  })

  const points = new THREE.Points(geo, matPoints)
  return points
}

// ─────────────────────────────────────────────
// 🎬 ANIMACIONES PRO
// ─────────────────────────────────────────────
function animateObjects(t) {
  if (!bread || !rollingPin) return

  // 🥖 PAN (respira)
  const breathe = Math.sin(t * 1.5) * 0.01

  bread.scale.set(
    1 + breathe,
    1 + breathe * 0.6,
    1 + breathe
  )

  bread.rotation.y += 0.002
  bread.position.y = 0.1 + Math.sin(t * 2) * 0.01

  // 🪵 RODILLO (rodando)
  const speed = t * 0.5
  const x = Math.sin(speed) * 0.1

  rollingPin.position.x = x
  rollingPin.position.y = 0.7 + Math.abs(Math.sin(speed * 2)) * 0.02

  rollingPin.rotation.z = -x * 4
  rollingPin.rotation.x = Math.sin(t * 2) * 0.1

  // 🌫️ HARINA (flotando)
  if (flourParticles) {
    flourParticles.rotation.y += 0.005
  }

  // 💡 LUZ VIVA
  scene.traverse((obj) => {
    if (obj.isDirectionalLight) {
      obj.intensity = 1.3 + Math.sin(t * 1.5) * 0.1
    }
  })
}

// ─────────────────────────────────────────────
// 🚀 INIT
// ─────────────────────────────────────────────
export function initScene(canvas) {
  clock = new THREE.Clock()

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setSize(canvas.clientWidth, canvas.clientHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.2

  scene = new THREE.Scene()
  scene.background = new THREE.Color(0xf5efe6)

  camera = new THREE.PerspectiveCamera(
    45,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    20
  )

  camera.position.set(2, 1.2, 2)
  camera.lookAt(0, 0.2, 0)

  // 💡 LUCES
  const keyLight = new THREE.DirectionalLight(0xffe2b8, 1.5)
  keyLight.position.set(3, 5, 2)
  keyLight.castShadow = true
  scene.add(keyLight)

  const fillLight = new THREE.DirectionalLight(0xffffff, 0.4)
  fillLight.position.set(-2, 2, 2)
  scene.add(fillLight)

  scene.add(new THREE.AmbientLight(0xffffff, 0.4))

  // 🧱 OBJETOS
  const counter = buildCounter()
  scene.add(counter)

  bread = buildBread()
  bread.position.set(-0.5, 0.1, 0)
  scene.add(bread)

  rollingPin = buildRollingPin()
  rollingPin.position.set(10, 1, 0.1)
  scene.add(rollingPin)

  flourParticles = buildFlourParticles()
  scene.add(flourParticles)

  // 🖱️ INTERACCIÓN
  let dragging = false

  window.addEventListener('mousedown', () => (dragging = true))
  window.addEventListener('mouseup', () => (dragging = false))

  window.addEventListener('mousemove', (e) => {
    if (!dragging) return

    const x = (e.clientX / window.innerWidth) * 2 - 1

    rollingPin.position.x = x * 1.0
    rollingPin.rotation.z = -x * 4
  })

  // 📐 RESIZE
  const onResize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight

    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  }

  window.addEventListener('resize', onResize)

  // 🔁 LOOP
  const animate = () => {
    animationId = requestAnimationFrame(animate)

    const t = clock.getElapsedTime()
    animateObjects(t)

    renderer.render(scene, camera)
  }

  animate()

  scene.userData = { onResize }
}

// ─────────────────────────────────────────────
// 🧹 CLEANUP
// ─────────────────────────────────────────────
export function disposeScene() {
  cancelAnimationFrame(animationId)

  if (scene?.userData?.onResize) {
    window.removeEventListener('resize', scene.userData.onResize)
  }

  renderer?.dispose()

  scene = null
  camera = null
  renderer = null
}