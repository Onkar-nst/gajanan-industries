import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/* Code-built 3D slant bed CNC lathe. A steel bar spins in a three jaw chuck, supported by a live
   centre, while a carbide insert on the turret machines a stepped shaft: dull mill scale stock
   turns into bright turned steel, curled chips fly off and coolant flows from a segmented hose.
   Then the finished part is shown and a new bar is loaded. Nothing is downloaded. */

const L = 3.4 // bar length
const R0 = 0.55 // stock radius
const A0 = -L / 2
const A1 = L / 2
const CUT_START = 1.78
const CUT_END = -1.02
const RET = 1.05 // retracted tool radius
const BED_TOP = -1.07 // bed surface, in the slant frame
const SLANT = Math.atan2(0.45, 0.89) // bed incline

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

// fine circumferential turning marks, used as a roughness map on the bar
function turningMarks() {
  const c = document.createElement('canvas')
  c.width = 4
  c.height = 1024
  const g = c.getContext('2d')
  for (let y = 0; y < c.height; y++) {
    const v = 175 + 60 * Math.random() + (y % 3 === 0 ? 20 : 0)
    g.fillStyle = `rgb(${v},${v},${v})`
    g.fillRect(0, y, 4, 1)
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(1, 3)
  t.colorSpace = THREE.NoColorSpace
  return t
}

export default function LatheModel({ className = '' }) {
  const host = useRef(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 700px)').matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.0
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex
    scene.environmentIntensity = 0.85

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)

    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(3, 8, 6)
    key.castShadow = true
    key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048)
    Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 })
    key.shadow.bias = -0.0004
    key.shadow.normalBias = 0.03
    key.shadow.radius = 4
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x9db8e8, 1.6)
    rim.position.set(-5, 2, -5)
    scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a93a3, 0.5))

    // ---- materials ----
    const marks = turningMarks()
    const mats = {
      steel: new THREE.MeshStandardMaterial({ color: 0xd9dde3, metalness: 1, roughness: 0.22 }),
      ground: new THREE.MeshStandardMaterial({ color: 0xc4c9d1, metalness: 1, roughness: 0.32 }),
      chuck: new THREE.MeshStandardMaterial({ color: 0x5d636c, metalness: 0.9, roughness: 0.34 }),
      oxide: new THREE.MeshStandardMaterial({ color: 0x23272d, metalness: 0.7, roughness: 0.42 }),
      navy: new THREE.MeshPhysicalMaterial({ color: 0x2f4d80, metalness: 0.15, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.25 }),
      paint: new THREE.MeshPhysicalMaterial({ color: 0xc6cbd3, metalness: 0.05, roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.4 }),
      paintMid: new THREE.MeshPhysicalMaterial({ color: 0x8b93a0, metalness: 0.1, roughness: 0.48, clearcoat: 0.35, clearcoatRoughness: 0.3 }),
      paintDark: new THREE.MeshPhysicalMaterial({ color: 0x3b414b, metalness: 0.1, roughness: 0.55, clearcoat: 0.2 }),
      carbide: new THREE.MeshStandardMaterial({ color: 0xc79a3e, metalness: 0.95, roughness: 0.28 }),
      hose: new THREE.MeshStandardMaterial({ color: 0x313844, metalness: 0.1, roughness: 0.45 }),
      chip: new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9, roughness: 0.3 }),
      coolant: new THREE.MeshStandardMaterial({ color: 0x9cc3ee, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.55, depthWrite: false }),
    }
    const barMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 1, roughness: 0.24, vertexColors: true, roughnessMap: marks, anisotropy: 0.55,
    })
    // vertex colour red channel tells raw stock (dark, rough, less metallic) from turned steel
    barMat.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  float cutK = clamp((vColor.r - 0.3) / 0.6, 0.0, 1.0);\n  roughnessFactor *= mix(2.4, 0.7, cutK);')
        .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n  metalnessFactor *= mix(0.55, 1.0, clamp((vColor.r - 0.3) / 0.6, 0.0, 1.0));')
    }

    const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m }
    const rbox = (w, h, d, r, mat, x, y, z) => mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat, x, y, z)
    const cylX = (r1, r2, len, seg, mat, x, y = 0, z = 0) => {
      const m = mesh(new THREE.CylinderGeometry(r1, r2, len, seg), mat, x, y, z)
      m.rotation.z = Math.PI / 2
      return m
    }

    const rig = new THREE.Group()
    const machine = new THREE.Group()
    const slant = new THREE.Group() // bed frame: x = spindle axis, z = tool infeed direction
    slant.rotation.x = SLANT
    machine.add(slant)
    rig.add(machine)
    scene.add(rig)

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
    const dirs = []
    for (let i = 0; i <= SEG; i++) {
      const phi = (i / SEG) * Math.PI * 2
      dirs.push([-Math.sin(phi), Math.cos(phi)])
    }
    // mottled mill scale on the raw stock
    const scale = new Float32Array(pos.count)
    for (let i = 0; i <= SEG; i++) {
      for (let j = 0; j < P; j++) {
        scale[i * P + j] = 0.9 + 0.08 * Math.sin(i * 0.35 + j * 0.11) * Math.sin(j * 0.07 - i * 0.21)
      }
    }
    const radii = new Float32Array(P)
    const cut = new Float32Array(P)
    const bar = new THREE.Mesh(barGeo, barMat)

    // ---- spindle: chuck, jaws and bar (rotates) ----
    const spindle = new THREE.Group()
    spindle.add(bar)
    const chuckGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0, A0 - 0.34), new THREE.Vector2(0.98, A0 - 0.34), new THREE.Vector2(1.0, A0 - 0.32),
      new THREE.Vector2(1.0, A0 - 0.02), new THREE.Vector2(0.9, A0 + 0.08), new THREE.Vector2(0.32, A0 + 0.08), new THREE.Vector2(0, A0 + 0.08),
    ], 72)
    chuckGeo.rotateZ(-Math.PI / 2)
    spindle.add(new THREE.Mesh(chuckGeo, mats.chuck))
    for (let k = 0; k < 3; k++) {
      const jaw = new THREE.Group()
      jaw.rotation.x = (k / 3) * Math.PI * 2
      // master jaw in its slot, stepped top jaw gripping the bar, two cap screws
      jaw.add(rbox(0.3, 0.42, 0.24, 0.025, mats.ground, A0 + 0.2, 0.76, 0))
      jaw.add(rbox(0.2, 0.24, 0.24, 0.02, mats.ground, A0 + 0.42, 0.67, 0))
      jaw.add(rbox(0.14, 0.2, 0.3, 0.02, mats.oxide, A0 + 0.1, 0.84, 0))
      for (const s of [0.68, 0.86]) jaw.add(cylX(0.035, 0.035, 0.05, 16, mats.oxide, A0 + 0.36, s, 0))
      spindle.add(jaw)
      const bolt = new THREE.Group()
      bolt.rotation.x = (k / 3) * Math.PI * 2 + Math.PI / 3
      bolt.add(cylX(0.05, 0.05, 0.04, 20, mats.oxide, A0 + 0.08, 0.66, 0))
      spindle.add(bolt)
    }
    slant.add(spindle)

    // ---- bed, headstock, tailstock (static) ----
    const bedX0 = A0 - 1.55
    const bedX1 = A1 + 2.35
    const bedZ0 = -1.1
    const bedZ1 = 3.7
    slant.add(rbox(bedX1 - bedX0, 0.5, bedZ1 - bedZ0, 0.06, mats.paint, (bedX0 + bedX1) / 2, BED_TOP - 0.25, (bedZ0 + bedZ1) / 2))
    for (const z of [1.25, 3.2]) slant.add(rbox(bedX1 - bedX0 - 0.3, 0.05, 0.13, 0.015, mats.steel, (bedX0 + bedX1) / 2, BED_TOP + 0.015, z))
    slant.add(rbox(1.05, 1.95, 1.85, 0.09, mats.navy, A0 - 0.95, BED_TOP + 0.97, -0.02))
    slant.add(rbox(0.12, 1.3, 1.3, 0.03, mats.paintDark, A0 - 0.43, -0.05, 0))
    slant.add(cylX(0.74, 0.74, 0.12, 64, mats.ground, A0 - 0.4))

    const tailX = A1 + 1.5
    slant.add(rbox(0.95, 0.72, 1.25, 0.07, mats.navy, tailX, BED_TOP + 0.36, 0))
    slant.add(cylX(0.36, 0.36, 1.0, 48, mats.navy, tailX, 0, 0))
    slant.add(rbox(1.0, 0.5, 0.72, 0.06, mats.navy, tailX, -0.36, 0))
    slant.add(cylX(0.2, 0.2, 0.7, 40, mats.ground, A1 + 0.7))
    slant.add(cylX(0.17, 0.17, 0.26, 40, mats.oxide, A1 + 0.24))
    const centre = cylX(0.13, 0.008, 0.16, 32, mats.steel, A1 + 0.04)
    slant.add(centre)
    const wheel = new THREE.Group()
    wheel.position.x = tailX + 0.62
    const rim2 = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.035, 12, 48), mats.steel)
    rim2.rotation.y = Math.PI / 2
    wheel.add(rim2, cylX(0.08, 0.08, 0.14, 24, mats.steel, 0))
    for (let k = 0; k < 3; k++) {
      const sp = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 10), mats.steel)
      sp.rotation.x = (k / 3) * Math.PI * 2
      sp.position.set(0, Math.cos(sp.rotation.x) * 0.17, Math.sin(sp.rotation.x) * 0.17)
      wheel.add(sp)
    }
    wheel.add(cylX(0.035, 0.035, 0.22, 12, mats.oxide, 0.12, 0.34, 0))
    slant.add(wheel)

    // ---- saddle (moves along the bed) ----
    const saddle = new THREE.Group()
    saddle.add(rbox(2.0, 0.2, 2.6, 0.05, mats.paint, 0.45, BED_TOP + 0.13, 2.2))
    slant.add(saddle)

    // ---- turret and tool (moves along and into the bed) ----
    const tool = new THREE.Group()
    // carbide insert: 80 degree rhombus, tip at the origin
    const ins = new THREE.Shape()
    ins.moveTo(0, 0); ins.lineTo(0.13, 0.155); ins.lineTo(0, 0.31); ins.lineTo(-0.13, 0.155); ins.closePath()
    const hole = new THREE.Path()
    hole.absarc(0, 0.155, 0.035, 0, Math.PI * 2, true)
    ins.holes.push(hole)
    const insGeo = new THREE.ExtrudeGeometry(ins, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 1, curveSegments: 16 })
    insGeo.rotateX(Math.PI / 2)
    insGeo.translate(0, 0.006, 0)
    const insert = new THREE.Mesh(insGeo, mats.carbide)
    insert.rotation.y = 0.26
    tool.add(insert)
    tool.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 16), mats.oxide, 0.04, 0.02, 0.15)) // clamp screw
    tool.add(rbox(0.22, 0.17, 1.05, 0.025, mats.oxide, 0.03, -0.12, 0.72))
    tool.add(rbox(0.18, 0.08, 0.34, 0.02, mats.oxide, 0.05, 0.0, 0.42))
    const TC = 1.75 // turret centre distance behind the tip
    const turret = new THREE.Group()
    turret.position.set(0.05, 0, TC)
    const disc = mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.5, 8), mats.paintDark)
    disc.rotation.set(Math.PI / 8, 0, Math.PI / 2)
    turret.add(disc)
    turret.add(cylX(0.3, 0.3, 0.06, 40, mats.ground, -0.27))
    for (let k = 0; k < 8; k++) {
      const st = new THREE.Group()
      st.rotation.x = (k / 8) * Math.PI * 2
      st.add(rbox(0.42, 0.26, 0.2, 0.03, mats.chuck, 0, 0, -0.68))
      if (k === 2 || k === 6) { // boring bar
        const bb = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 20), mats.steel, 0, 0, -0.95)
        bb.rotation.x = Math.PI / 2
        st.add(bb)
      }
      if (k === 4) st.add(rbox(0.16, 0.14, 0.4, 0.02, mats.oxide, 0, 0, -0.95))
      turret.add(st)
    }
    tool.add(turret)
    tool.add(rbox(0.8, 1.05, 1.25, 0.08, mats.paintMid, 0.7, -0.1, TC))
    tool.add(rbox(0.82, 0.08, 1.27, 0.03, mats.navy, 0.7, 0.3, TC)) // accent band
    tool.add(rbox(1.9, 0.22, 1.5, 0.05, mats.paintDark, 0.45, -0.74, TC))
    // segmented coolant hose from the turret housing to just above the insert
    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, 0.6, 1.45), new THREE.Vector3(0.45, 0.82, 0.95), new THREE.Vector3(0.3, 0.6, 0.5), new THREE.Vector3(0.2, 0.34, 0.3),
    ])
    const beads = Math.round(hoseCurve.getLength() / 0.05)
    const hose = new THREE.InstancedMesh(new THREE.SphereGeometry(0.042, 12, 8), mats.hose, beads)
    const m4 = new THREE.Matrix4()
    for (let k = 0; k < beads; k++) hose.setMatrixAt(k, m4.makeTranslation(hoseCurve.getPointAt(k / (beads - 1))))
    tool.add(hose)
    const nozEnd = new THREE.Vector3(0.2, 0.34, 0.3)
    const aim = new THREE.Vector3(0.0, 0.03, 0.02)
    const noz = mesh(new THREE.CylinderGeometry(0.018, 0.04, 0.12, 16), mats.hose)
    noz.position.copy(nozEnd).lerp(aim, 0.12)
    noz.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), aim.clone().sub(nozEnd).normalize())
    tool.add(noz)
    const streamLen = nozEnd.distanceTo(aim)
    const stream = mesh(new THREE.CylinderGeometry(0.012, 0.022, streamLen, 12, 1, true), mats.coolant)
    stream.position.copy(nozEnd).lerp(aim, 0.5)
    stream.quaternion.copy(noz.quaternion)
    stream.visible = false
    tool.add(stream)
    slant.add(tool)
    const placeTool = (a, r) => { tool.position.set(a, 0, r); saddle.position.x = a }

    machine.traverse((o) => { if (o.isMesh && o !== stream) { o.castShadow = true; o.receiveShadow = true } })

    // ---- chips (curled swarf) ----
    const CH = 150
    const chipGeo = new THREE.TorusGeometry(0.045, 0.011, 5, 12, Math.PI * 1.55)
    const chips = new THREE.InstancedMesh(chipGeo, mats.chip, CH)
    chips.castShadow = true
    const chipPos = new Float32Array(CH * 3)
    const chipVel = new Float32Array(CH * 3)
    const chipRot = new Float32Array(CH * 3)
    const chipSpin = new Float32Array(CH * 3)
    const chipLife = new Float32Array(CH)
    const chipSize = new Float32Array(CH)
    const chipTints = [new THREE.Color(0xc9ced6), new THREE.Color(0xb9bec7), new THREE.Color(0xc2a36b), new THREE.Color(0x8a8fb0)]
    const zero = new THREE.Matrix4().makeScale(0, 0, 0)
    for (let k = 0; k < CH; k++) { chips.setMatrixAt(k, zero); chips.setColorAt(k, chipTints[0]) }
    slant.add(chips)
    let chipNext = 0
    const emitChip = (x, r) => {
      const k = chipNext
      chipNext = (chipNext + 1) % CH
      chipPos[k * 3] = x; chipPos[k * 3 + 1] = 0.05; chipPos[k * 3 + 2] = r
      chipVel[k * 3] = 0.2 + Math.random() * 0.8
      chipVel[k * 3 + 1] = 0.3 + Math.random() * 1.1
      chipVel[k * 3 + 2] = 0.1 + Math.random() * 0.45
      for (let n = 0; n < 3; n++) { chipRot[k * 3 + n] = Math.random() * 6.3; chipSpin[k * 3 + n] = (Math.random() - 0.5) * 18 }
      chipLife[k] = 2.2 + Math.random() * 1.2
      chipSize[k] = 0.9 + Math.random() * 0.8
      chips.setColorAt(k, chipTints[(Math.random() * chipTints.length) | 0])
      chips.instanceColor.needsUpdate = true
    }
    // gravity expressed in the slant frame
    const gY = -Math.cos(SLANT) * 6
    const gZ = Math.sin(SLANT) * 2.5 // part of the pull along the incline is taken by friction

    // ---- coolant droplets ----
    const DR = 160
    const dPos = new Float32Array(DR * 3)
    const dVel = new Float32Array(DR * 3)
    const dLife = new Float32Array(DR)
    for (let k = 0; k < DR; k++) dPos[k * 3 + 1] = -999
    const dGeo = new THREE.BufferGeometry()
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3))
    const drops = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: 0x7fa8db, size: 0.035, transparent: true, opacity: 0.75, depthWrite: false }))
    slant.add(drops)
    let dNext = 0
    const emitDrop = (x, r) => {
      const k = dNext
      dNext = (dNext + 1) % DR
      dPos[k * 3] = x; dPos[k * 3 + 1] = 0.03; dPos[k * 3 + 2] = r
      dVel[k * 3] = (Math.random() - 0.5) * 1.6
      dVel[k * 3 + 1] = Math.random() * 1.2
      dVel[k * 3 + 2] = 0.2 + Math.random() * 1.4
      dLife[k] = 0.4 + Math.random() * 0.4
    }

    const setBar = (toolA, morph) => {
      // morph: 1 = fully stock (used while loading a new bar)
      for (let j = 0; j < P; j++) {
        const a = j === 0 ? A0 : j === P - 1 ? A1 : axial[j - 1]
        const s = smooth((a - toolA) / 0.04 + 0.5)
        cut[j] = morph > 0 ? (a >= CUT_END - 0.02 ? 1 : 0) * (1 - morph) : Math.max(cut[j], s)
        radii[j] = j === 0 || j === P - 1 ? 0 : R0 + (target(a) - R0) * cut[j]
      }
      for (let i = 0; i <= SEG; i++) {
        const [dy, dz] = dirs[i]
        for (let j = 0; j < P; j++) {
          const v = i * P + j
          pos.setY(v, dy * radii[j])
          pos.setZ(v, dz * radii[j])
          const c = cut[j]
          const n = scale[v] * (1 - c) + c
          colors[v * 3] = (0.31 + 0.6 * c) * n
          colors[v * 3 + 1] = (0.32 + 0.6 * c) * n
          colors[v * 3 + 2] = (0.35 + 0.59 * c) * n
        }
      }
      pos.needsUpdate = true
      barGeo.attributes.color.needsUpdate = true
      barGeo.computeVertexNormals()
    }

    // frame the whole machine, whatever the container's aspect
    machine.rotation.set(0.42, -0.5, 0)
    placeTool(CUT_START + 0.5, RET)
    setBar(99, 0)
    slant.remove(chips, drops) // particles are parked off screen, keep them out of the framing box
    rig.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(slant)
    slant.add(chips, drops)
    const ctr = box.getCenter(new THREE.Vector3())
    machine.position.sub(ctr)
    const size = box.getSize(new THREE.Vector3())
    const fitH = size.y / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const fitW = size.x / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))

    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      const d = Math.max(fitH, fitW / camera.aspect) * 0.98 + size.z * 0.3
      camera.position.set(0, 0, d)
      camera.lookAt(0, 0, 0)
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
      target2.x = ((e.clientY - r.top) / r.height - 0.5) * 0.3
      target2.y = ((e.clientX - r.left) / r.width - 0.5) * 0.5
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

    if (reduce) { cut.fill(0); setBar(CUT_END, 0); placeTool(CUT_START + 0.5, RET) }

    const q = new THREE.Quaternion()
    const e3 = new THREE.Euler()
    const v3 = new THREE.Vector3()
    const s3 = new THREE.Vector3()
    let last = performance.now()
    const start = last
    let raf
    let chipAcc = 0
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const nowMs = performance.now()
      const dt = Math.min((nowMs - last) / 1000, 0.05)
      last = nowMs
      if (!visible) return
      const now = (nowMs - start) / 1000

      let cutting = false
      let flowing = false
      let tipA = 0
      let tipR = 0
      if (!reduce) {
        const t = now % CYCLE
        if (t < T_IN) {
          const k = smooth(t / T_IN)
          placeTool(CUT_START + 0.5 * (1 - k), RET - (RET - target(A1 - 0.01)) * k)
          flowing = k > 0.5
        } else if (t < T_IN + T_CUT) {
          const a = CUT_START + (CUT_END - CUT_START) * ((t - T_IN) / T_CUT)
          setBar(a, 0)
          tipA = a
          tipR = target(Math.min(a, A1 - 0.01))
          placeTool(a, tipR)
          cutting = a < A1
          flowing = true
        } else if (t < T_IN + T_CUT + T_OUT) {
          const k = smooth((t - T_IN - T_CUT) / T_OUT)
          placeTool(CUT_END, target(CUT_END + 0.01) + k * (RET - target(CUT_END + 0.01)))
          flowing = k < 0.4
        } else if (t < T_IN + T_CUT + T_OUT + T_SHOW) {
          placeTool(CUT_END + (CUT_START + 0.5 - CUT_END) * smooth((t - T_IN - T_CUT - T_OUT) / T_SHOW), RET)
        } else {
          const k = smooth((t - T_IN - T_CUT - T_OUT - T_SHOW) / T_LOAD)
          setBar(99, k)
          if (k >= 1) cut.fill(0)
        }
        spindle.rotation.x -= dt * 9
      }

      // coolant
      stream.visible = flowing
      if (flowing) stream.scale.set(1 + Math.random() * 0.25, 1, 1 + Math.random() * 0.25)
      if (cutting) {
        chipAcc += dt * 34
        while (chipAcc > 1) { emitChip(tipA, tipR); chipAcc -= 1 }
        for (let n = 0; n < 4; n++) emitDrop(tipA, tipR)
      }

      for (let k = 0; k < CH; k++) {
        if (chipLife[k] <= 0) continue
        chipLife[k] -= dt
        const i3 = k * 3
        const landed = chipPos[i3 + 1] <= BED_TOP + 0.02
        if (!landed) {
          chipVel[i3 + 1] += gY * dt
          chipVel[i3 + 2] += gZ * dt
          chipPos[i3] += chipVel[i3] * dt
          chipPos[i3 + 1] += chipVel[i3 + 1] * dt
          chipPos[i3 + 2] += chipVel[i3 + 2] * dt
          for (let n = 0; n < 3; n++) chipRot[i3 + n] += chipSpin[i3 + n] * dt
          if (chipPos[i3 + 1] < BED_TOP + 0.02) chipPos[i3 + 1] = BED_TOP + 0.02
        }
        const fade = Math.min(chipLife[k] / 0.4, 1)
        q.setFromEuler(e3.set(chipRot[i3], chipRot[i3 + 1], chipRot[i3 + 2]))
        s3.setScalar(chipLife[k] > 0 ? chipSize[k] * fade : 0)
        chips.setMatrixAt(k, m4.compose(v3.set(chipPos[i3], chipPos[i3 + 1], chipPos[i3 + 2]), q, s3))
      }
      chips.instanceMatrix.needsUpdate = true

      for (let k = 0; k < DR; k++) {
        if (dLife[k] <= 0) { dPos[k * 3 + 1] = -999; continue }
        dLife[k] -= dt
        dVel[k * 3 + 1] += gY * dt
        dVel[k * 3 + 2] += gZ * dt
        dPos[k * 3] += dVel[k * 3] * dt
        dPos[k * 3 + 1] += dVel[k * 3 + 1] * dt
        dPos[k * 3 + 2] += dVel[k * 3 + 2] * dt
      }
      dGeo.attributes.position.needsUpdate = true

      cur.x += (target2.x - cur.x) * 0.06
      cur.y += (target2.y - cur.y) * 0.06
      rig.rotation.x = cur.x
      rig.rotation.y = cur.y + spin
      if (drag === null) spin *= 0.97
      rig.position.y = Math.sin(now * 0.8) * 0.04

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
      ;[...Object.values(mats), barMat, drops.material].forEach((m) => m.dispose())
      marks.dispose()
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className={`gear3d ${className}`} role="img" aria-label="3D animation of a CNC lathe machining a steel shaft" />
}
