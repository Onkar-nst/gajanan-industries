import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/* Code-built 3D CNC turning scene: a steel bar spins in a three jaw chuck while a cutting tool
   traverses it, machining a stepped shaft live (raw stock turns into bright machined steel),
   throwing sparks. Then the finished part is shown and a new bar is loaded. Nothing is downloaded. */

const L = 3.4 // bar length
const R0 = 0.55 // stock radius
const A0 = -L / 2
const A1 = L / 2
const CUT_START = 1.78
const CUT_END = -1.02

// finished profile of the shaft (radius at axial position a)
function target(a) {
  if (a < -1.0) return R0
  if (a < -0.55) return 0.47
  if (a < -0.05) return 0.38 + 0.016 * Math.sin(a * 110) // threaded section
  if (a < 0.3) return 0.52
  if (a < 0.95) return a > 0.8 && a < 0.88 ? 0.31 : 0.44 // groove
  if (a < 1.25) return 0.4
  const ch = Math.max(0, a - (A1 - 0.06)) // end chamfer
  return 0.3 - ch
}

const smooth = (t) => { const x = Math.min(Math.max(t, 0), 1); return x * x * (3 - 2 * x) }

export default function LatheModel({ className = '' }) {
  const host = useRef(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0.3, 12.2)
    camera.lookAt(0, 0, 0)

    const key = new THREE.DirectionalLight(0xffffff, 1.5)
    key.position.set(3, 5, 5)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x8fb0ea, 2)
    rim.position.set(-4, -2, -4)
    scene.add(rim)
    const sparkLight = new THREE.PointLight(0xff9a3c, 0, 2.2, 2)
    scene.add(sparkLight)

    const steel = new THREE.MeshStandardMaterial({ color: 0xd4d8de, metalness: 1, roughness: 0.25 })
    const dark = new THREE.MeshStandardMaterial({ color: 0x3a3f47, metalness: 0.9, roughness: 0.4 })
    const navy = new THREE.MeshStandardMaterial({ color: 0x2f4d80, metalness: 0.6, roughness: 0.35 })
    const gold = new THREE.MeshStandardMaterial({ color: 0xd8a93b, metalness: 1, roughness: 0.25 })
    const barMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.28, vertexColors: true })

    const rig = new THREE.Group()
    const machine = new THREE.Group()
    rig.add(machine)
    scene.add(rig)
    machine.position.x = -0.3
    machine.rotation.set(0.32, -0.5, 0)

    // ---- the bar (lathe geometry, axis along X) ----
    const N = 180
    const SEG = 72
    const axial = []
    for (let j = 0; j < N; j++) axial.push(A0 + (j / (N - 1)) * L)
    const prof = [new THREE.Vector2(0, A0), ...axial.map((a) => new THREE.Vector2(R0, a)), new THREE.Vector2(0, A1)]
    const P = prof.length
    const barGeo = new THREE.LatheGeometry(prof, SEG)
    barGeo.rotateZ(-Math.PI / 2) // revolve axis Y -> X
    const pos = barGeo.attributes.position
    const colors = new Float32Array(pos.count * 3)
    barGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const dirs = [] // radial unit vector per segment ring
    for (let i = 0; i <= SEG; i++) {
      const phi = (i / SEG) * Math.PI * 2
      dirs.push([-Math.sin(phi), Math.cos(phi)])
    }
    const radii = new Float32Array(P)
    const cut = new Float32Array(P)
    const bar = new THREE.Mesh(barGeo, barMat)

    const spindle = new THREE.Group()
    spindle.add(bar)
    // chuck with three jaws
    const chuck = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.5, 64), dark)
    chuck.rotation.z = Math.PI / 2
    chuck.position.x = A0 - 0.12
    spindle.add(chuck)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.03, 12, 64), steel)
    ring.rotation.y = Math.PI / 2
    ring.position.x = A0 + 0.13
    spindle.add(ring)
    for (let k = 0; k < 3; k++) {
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 0.2), steel)
      const ang = (k / 3) * Math.PI * 2
      jaw.position.set(A0 + 0.24, Math.cos(ang) * 0.72, Math.sin(ang) * 0.72)
      jaw.rotation.x = -ang
      spindle.add(jaw)
    }
    machine.add(spindle)

    // headstock and tailstock (static)
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 2.3, 1.7), navy)
    head.position.set(A0 - 0.75, -0.15, 0)
    machine.add(head)
    const centre = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.3, 40), steel)
    centre.rotation.z = Math.PI / 2
    centre.position.set(A1 + 0.15, 0, 0)
    machine.add(centre)
    const quill = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.9, 40), dark)
    quill.rotation.z = Math.PI / 2
    quill.position.set(A1 + 0.75, 0, 0)
    machine.add(quill)
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, 1.1), navy)
    tail.position.set(A1 + 1.35, -0.3, 0)
    machine.add(tail)

    // cutting tool, approaching from the front and slightly below
    const tDir = new THREE.Vector3(0, -0.45, 0.89).normalize()
    const tool = new THREE.Group()
    const holder = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 1.4), navy)
    holder.position.z = 0.82
    const insert = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 4), gold)
    insert.rotation.x = -Math.PI / 2
    insert.position.z = 0.1
    tool.add(holder, insert)
    tool.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tDir)
    machine.add(tool)
    const placeTool = (a, r) => tool.position.copy(tDir).multiplyScalar(r).setX(a)

    // sparks
    const SP = 320
    const spPos = new Float32Array(SP * 3)
    const spCol = new Float32Array(SP * 3)
    const spVel = new Float32Array(SP * 3)
    const spLife = new Float32Array(SP)
    for (let k = 0; k < SP; k++) spPos[k * 3 + 1] = -999
    const spGeo = new THREE.BufferGeometry()
    spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3))
    spGeo.setAttribute('color', new THREE.BufferAttribute(spCol, 3))
    const sparks = new THREE.Points(spGeo, new THREE.PointsMaterial({
      size: 0.06, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false,
    }))
    machine.add(sparks)
    let spNext = 0
    const emit = (p) => {
      const k = spNext
      spNext = (spNext + 1) % SP
      spPos[k * 3] = p.x; spPos[k * 3 + 1] = p.y; spPos[k * 3 + 2] = p.z
      spVel[k * 3] = (Math.random() - 0.3) * 1.4
      spVel[k * 3 + 1] = -0.4 - Math.random() * 1.6
      spVel[k * 3 + 2] = 0.6 + Math.random() * 1.8
      spLife[k] = 0.5 + Math.random() * 0.5
    }

    const setBar = (toolA, morph) => {
      // morph: 1 = fully stock (used while loading a new bar)
      for (let j = 0; j < P; j++) {
        const a = j === 0 ? A0 : j === P - 1 ? A1 : axial[j - 1]
        const s = smooth((a - toolA) / 0.04 + 0.5)
        cut[j] = morph > 0 ? (a >= CUT_END - 0.02 ? 1 : 0) * (1 - morph) : Math.max(cut[j], s)
        const r = j === 0 || j === P - 1 ? 0 : R0 + (target(a) - R0) * cut[j]
        radii[j] = r
      }
      for (let i = 0; i <= SEG; i++) {
        const [dy, dz] = dirs[i]
        for (let j = 0; j < P; j++) {
          const v = i * P + j
          pos.setY(v, dy * radii[j])
          pos.setZ(v, dz * radii[j])
          const c = cut[j]
          colors[v * 3] = 0.34 + 0.56 * c
          colors[v * 3 + 1] = 0.36 + 0.55 * c
          colors[v * 3 + 2] = 0.4 + 0.52 * c
        }
      }
      pos.needsUpdate = true
      barGeo.attributes.color.needsUpdate = true
      barGeo.computeVertexNormals()
    }

    // sizing
    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    // interaction
    const target2 = { x: 0, y: 0 }
    const cur = { x: 0, y: 0 }
    let drag = null
    let spin = 0
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      target2.x = ((e.clientY - r.top) / r.height - 0.5) * 0.35
      target2.y = ((e.clientX - r.left) / r.width - 0.5) * 0.6
      if (drag !== null) { spin += (e.clientX - drag) * 0.008; drag = e.clientX }
    }
    const onDown = (e) => { drag = e.clientX; el.classList.add('is-drag') }
    const onUp = () => { drag = null; el.classList.remove('is-drag') }
    window.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    let visible = true
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
    io.observe(el)

    // cycle timing (seconds)
    const T_IN = 1.2 // tool approaches
    const T_CUT = 7 // machining pass
    const T_OUT = 0.8 // tool retracts
    const T_SHOW = 2.6 // finished part on display
    const T_LOAD = 1 // new bar loads
    const CYCLE = T_IN + T_CUT + T_OUT + T_SHOW + T_LOAD
    const tipPos = new THREE.Vector3()

    if (reduce) { cut.fill(0); setBar(CUT_END, 0); placeTool(CUT_END, 2) }
    else setBar(99, 0)

    let last = performance.now()
    const start = last
    let raf
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const nowMs = performance.now()
      const dt = Math.min((nowMs - last) / 1000, 0.05)
      last = nowMs
      if (!visible) return
      const now = (nowMs - start) / 1000

      let cutting = false
      if (!reduce) {
        const t = now % CYCLE
        if (t < T_IN) {
          const k = smooth(t / T_IN)
          placeTool(CUT_START + 0.4, 2.2 - (2.2 - target(CUT_START - 0.01)) * k)
        } else if (t < T_IN + T_CUT) {
          const a = CUT_START + (CUT_END - CUT_START) * ((t - T_IN) / T_CUT)
          setBar(a, 0)
          placeTool(a, target(Math.min(a, A1 - 0.01)))
          cutting = a < A1
        } else if (t < T_IN + T_CUT + T_OUT) {
          const k = smooth((t - T_IN - T_CUT) / T_OUT)
          placeTool(CUT_END, target(CUT_END + 0.01) + k * 1.9)
        } else if (t < T_IN + T_CUT + T_OUT + T_SHOW) {
          placeTool(CUT_END + (CUT_START + 0.4 - CUT_END) * smooth((t - T_IN - T_CUT - T_OUT) / T_SHOW), 2.2)
        } else {
          const k = smooth((t - T_IN - T_CUT - T_OUT - T_SHOW) / T_LOAD)
          setBar(99, k)
          if (k >= 1) cut.fill(0)
        }
        spindle.rotation.x -= dt * 7
      }

      // sparks
      if (cutting) {
        tipPos.copy(tool.position)
        for (let n = 0; n < 6; n++) emit(tipPos)
        sparkLight.position.copy(tipPos).applyMatrix4(machine.matrixWorld)
        sparkLight.intensity = 3 + Math.random() * 2.5
      } else {
        sparkLight.intensity *= 0.85
      }
      for (let k = 0; k < SP; k++) {
        if (spLife[k] <= 0) { spPos[k * 3 + 1] = -999; continue }
        spLife[k] -= dt
        spVel[k * 3 + 1] -= 4.5 * dt
        spPos[k * 3] += spVel[k * 3] * dt
        spPos[k * 3 + 1] += spVel[k * 3 + 1] * dt
        spPos[k * 3 + 2] += spVel[k * 3 + 2] * dt
        const f = Math.min(Math.max(spLife[k], 0) / 0.9, 1) // 1 = fresh (yellow), 0 = old (deep orange)
        spCol[k * 3] = 1
        spCol[k * 3 + 1] = 0.45 + 0.45 * f
        spCol[k * 3 + 2] = 0.1 + 0.35 * f
      }
      spGeo.attributes.position.needsUpdate = true
      spGeo.attributes.color.needsUpdate = true

      cur.x += (target2.x - cur.x) * 0.06
      cur.y += (target2.y - cur.y) * 0.06
      rig.rotation.x = cur.x
      rig.rotation.y = cur.y + spin
      if (drag === null) spin *= 0.97
      rig.position.y = Math.sin(now * 0.8) * 0.05

      renderer.render(scene, camera)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose() })
      ;[steel, dark, navy, gold, barMat, sparks.material].forEach((m) => m.dispose())
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className={`gear3d ${className}`} role="img" aria-label="3D animation of a CNC lathe machining a steel shaft" />
}
