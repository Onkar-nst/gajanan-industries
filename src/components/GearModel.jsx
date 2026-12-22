import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/* Procedural, fully code-built 3D model of a machined gear set: a navy anodised drive gear
   meshing with two steel gears, on a polished shaft with a hex nut. Nothing is downloaded. */

const M = 0.075 // gear module (tooth size)

function gearGeometry({ teeth, depth, bore, holes = 0, holeR = 0, holeAt = 0 }) {
  const rp = (M * teeth) / 2
  const ra = rp + M
  const rr = rp - 1.25 * M
  const step = (Math.PI * 2) / teeth
  const s = new THREE.Shape()
  const pt = (r, a) => [r * Math.cos(a), r * Math.sin(a)]
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const profile = [
      [rr, a - 0.5 * step], [rr, a - 0.4 * step], [rr, a - 0.3 * step],
      [rp, a - 0.2 * step],
      [ra, a - 0.11 * step], [ra, a], [ra, a + 0.11 * step],
      [rp, a + 0.2 * step],
      [rr, a + 0.3 * step], [rr, a + 0.4 * step],
    ]
    profile.forEach(([r, ang], k) => {
      const [x, y] = pt(r, ang)
      if (i === 0 && k === 0) s.moveTo(x, y)
      else s.lineTo(x, y)
    })
  }
  s.closePath()
  const b = new THREE.Path()
  b.absarc(0, 0, bore, 0, Math.PI * 2, true)
  s.holes.push(b)
  for (let h = 0; h < holes; h++) {
    const a = (h / holes) * Math.PI * 2 + Math.PI / holes
    const p = new THREE.Path()
    p.absarc(holeAt * Math.cos(a), holeAt * Math.sin(a), holeR, 0, Math.PI * 2, true)
    s.holes.push(p)
  }
  const g = new THREE.ExtrudeGeometry(s, {
    depth, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 3, curveSegments: 28,
  })
  g.translate(0, 0, -depth / 2)
  return { geometry: g, rp, step }
}

const easeOut = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4)

export default function GearModel({ className = '' }) {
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
    camera.position.set(0, 0, 9.4)

    const key = new THREE.DirectionalLight(0xffffff, 1.6)
    key.position.set(3, 4, 5)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x8fb0ea, 2.2)
    rim.position.set(-4, -2, -3)
    scene.add(rim)

    const navy = new THREE.MeshStandardMaterial({ color: 0x2f4d80, metalness: 0.75, roughness: 0.3 })
    const steel = new THREE.MeshStandardMaterial({ color: 0xd4d8de, metalness: 1, roughness: 0.24 })
    const dark = new THREE.MeshStandardMaterial({ color: 0x3a3f47, metalness: 0.9, roughness: 0.38 })

    const rig = new THREE.Group() // mouse / drag tilt
    const asm = new THREE.Group() // the assembly
    rig.add(asm)
    scene.add(rig)

    // drive gear
    const A = gearGeometry({ teeth: 30, depth: 0.34, bore: 0.17, holes: 6, holeR: 0.17, holeAt: 0.62 })
    const gearA = new THREE.Mesh(A.geometry, navy)
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.5, 48), steel)
    hub.rotation.x = Math.PI / 2
    const partA = new THREE.Group()
    partA.add(gearA, hub)

    // shaft + hex nut through the drive gear (does not spin with it visually: it is round)
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.35, 48), steel)
    shaft.rotation.x = Math.PI / 2
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 6), steel)
    nut.rotation.x = Math.PI / 2
    nut.position.z = 0.45
    const washer = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.045, 16, 48), dark)
    washer.position.z = 0.32
    const partShaft = new THREE.Group()
    partShaft.add(shaft, nut, washer)

    // follower gears
    const B = gearGeometry({ teeth: 15, depth: 0.3, bore: 0.11, holes: 0 })
    const gearB = new THREE.Mesh(B.geometry, steel)
    const hubB = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.42, 40), steel)
    hubB.rotation.x = Math.PI / 2
    const partB = new THREE.Group()
    partB.add(gearB, hubB)

    const C = gearGeometry({ teeth: 20, depth: 0.26, bore: 0.12, holes: 4, holeR: 0.09, holeAt: 0.4 })
    const gearC = new THREE.Mesh(C.geometry, steel)
    const partC = new THREE.Group()
    partC.add(gearC)

    const phiB = THREE.MathUtils.degToRad(-38)
    const phiC = THREE.MathUtils.degToRad(132)
    const dB = A.rp + B.rp
    const dC = A.rp + C.rp
    const homeB = new THREE.Vector3(dB * Math.cos(phiB), dB * Math.sin(phiB), 0)
    const homeC = new THREE.Vector3(dC * Math.cos(phiC), dC * Math.sin(phiC), 0)
    asm.add(partA, partShaft, partB, partC)
    asm.position.set(0.05, 0, 0)
    asm.rotation.set(-0.38, 0.5, 0.1)

    // exploded start positions
    const parts = [
      { obj: partA, from: new THREE.Vector3(0, 0, -3.2), to: new THREE.Vector3(0, 0, 0), delay: 0.05 },
      { obj: partShaft, from: new THREE.Vector3(0, 0, 4.2), to: new THREE.Vector3(0, 0, 0), delay: 0.5 },
      { obj: partB, from: homeB.clone().add(new THREE.Vector3(2.2, -1.4, 1.5)), to: homeB, delay: 0.25 },
      { obj: partC, from: homeC.clone().add(new THREE.Vector3(-2.2, 1.6, 1.2)), to: homeC, delay: 0.38 },
    ]
    parts.forEach((p) => p.obj.position.copy(p.from))

    const gearAngles = (tA) => {
      const tB = phiB + Math.PI - B.step / 2 - (30 / 15) * (tA - phiB)
      const tC = phiC + Math.PI - C.step / 2 - (30 / 20) * (tA - phiC)
      return [tA, tB, tC]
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
    const target = { x: 0, y: 0 }
    const cur = { x: 0, y: 0 }
    let drag = null
    let spin = 0
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      target.x = ((e.clientY - r.top) / r.height - 0.5) * 0.5
      target.y = ((e.clientX - r.left) / r.width - 0.5) * 0.7
      if (drag) { spin += (e.clientX - drag) * 0.008; drag = e.clientX }
    }
    const onDown = (e) => { drag = e.clientX; el.classList.add('is-drag') }
    const onUp = () => { drag = null; el.classList.remove('is-drag') }
    window.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    let visible = true
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
    io.observe(el)

    let last = performance.now()
    const start = last
    let t0 = null
    let theta = 0
    let raf
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const nowMs = performance.now()
      const dt = Math.min((nowMs - last) / 1000, 0.05)
      last = nowMs
      if (!visible) return
      const now = (nowMs - start) / 1000
      if (t0 === null) t0 = now
      const t = reduce ? 10 : now - t0

      // assemble
      parts.forEach((p) => {
        const k = easeOut((t - p.delay) / 1.6)
        p.obj.position.lerpVectors(p.from, p.to, k)
        p.obj.scale.setScalar(0.6 + 0.4 * k)
      })
      const built = easeOut((t - 0.2) / 2)

      // spin: fast while assembling, then a steady turn
      if (!reduce) theta += dt * (0.35 + (1 - built) * 2.4)
      const [tA, tB, tC] = gearAngles(theta)
      gearA.rotation.z = tA
      hub.rotation.y = tA
      gearB.rotation.z = tB
      gearC.rotation.z = tC

      cur.x += (target.x - cur.x) * 0.06
      cur.y += (target.y - cur.y) * 0.06
      rig.rotation.x = cur.x
      rig.rotation.y = cur.y + spin
      if (!drag) spin *= 0.97
      asm.position.y = Math.sin(now * 0.9) * 0.06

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
      ;[navy, steel, dark].forEach((m) => m.dispose())
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className={`gear3d ${className}`} role="img" aria-label="3D model of a precision machined gear set" />
}
