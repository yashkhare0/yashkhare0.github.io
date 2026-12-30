import {
  BufferGeometry,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Material,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  OrthographicCamera,
  PCFSoftShadowMap,
  PMREMGenerator,
  Scene,
  WebGLRenderer,
} from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"

// The Sculta file uses world-space vertices. Move each group to its joint
// without changing the model's rest pose.
function rig(model: Group) {
  function joint(parent: Object3D, names: RegExp, x: number, y: number, z: number) {
    const group = new Group()
    group.position.set(x, y, z)
    for (const part of [...parent.children]) {
      if (names.test(part.name.replace("studio_", ""))) group.attach(part)
    }
    parent.attach(group)
    return group
  }
  const ball = joint(model, /^(ball|band)/, 0, 0, 0)
  const head = joint(model, /^(head|brow|cheek|dot|ear|eye|glint|nose|smile|tongue|snout)/, 0, 1.36, 0)
  const ears = [-1, 1].map((side) => joint(head, side < 0 ? /ear_l/ : /ear_r/, side * 0.89, 2.06, 0))
  const eyes = joint(head, /^(eye|glint)/, 0, 1.72, 0.76)
  const tail = joint(model, /^tail/, 0.28, 0.15, -0.5)
  const paw = joint(model, /^(leg|foot|toe\d)_r/, 0.42, 0.62, 0.33)
  return { head, ears, eyes, tail, paw, ball }
}

function lightStudio(scene: Scene, renderer: WebGLRenderer) {
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const env = pmrem.fromScene(room, 0.04)
  room.dispose()
  pmrem.dispose()
  scene.environment = env.texture
  scene.environmentIntensity = 0.28
  const key = new DirectionalLight(0xfff8ee, 2.05)
  key.position.set(-4, 6, 4)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, far: 15 })
  key.shadow.normalBias = 0.018
  key.shadow.bias = -0.0004
  const rim = new DirectionalLight(0xedf4ff, 2.7)
  rim.position.set(3, 4, -4)
  scene.add(key, rim, new HemisphereLight(0xfffcfa, 0xefdbce, 0.88))
  return () => {
    key.shadow.dispose()
    env.dispose()
  }
}

function pose(joints: ReturnType<typeof rig>, t: number, progress: number, x: number, y: number) {
  const { head, ears, eyes, tail, paw, ball } = joints
  const leap = Math.sin(progress * Math.PI)
  const arc = progress * Math.PI * 2
  head.rotation.set(
    0.04 + y * 0.19 - leap * 0.15,
    x * 0.29 + Math.sin(arc) * 0.32,
    0.12 + Math.sin(t * 1.6) * 0.033 - x * 0.12 - leap * 0.3
  )
  eyes.scale.y = 1 - 0.95 * Math.pow(Math.max(Math.cos(t * 1.7 + 2.7), 0), 140)
  ears.forEach((ear, i) => {
    ear.rotation.z = (i ? 1 : -1) * (leap * 0.65 + Math.sin(t * 2.2) * 0.026)
  })
  tail.rotation.z = Math.sin(t * 5) * 0.24
  paw.rotation.x = -leap * 1.35
  ball.position.set(1.52 * Math.cos(arc), 1.97 + Math.cos(arc * 2) * 0.57, Math.sin(arc) * 1.65 + 0.44)
  ball.position.y += 0.065 * Math.sin(t * 2.1)
  ball.rotation.set(t * 0.5, arc, arc * 1.8)
}

export async function mountCompanion(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true })
  if (!gl) return
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      canvas.dataset.ready = "false"
    },
    { signal }
  )
  const { scene: model } = await new GLTFLoader().loadAsync("/studio/companion.glb")
  if (signal.aborted) return
  const renderer = new WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFSoftShadowMap
  const scene = new Scene()
  const camera = new OrthographicCamera(-2.2, 2.2, 2.2, -2.2, 0.1, 30)
  camera.position.set(0, 0.45, 8)
  camera.lookAt(0, 0, 0)
  const disposeLights = lightStudio(scene, renderer)
  const joints = rig(model)
  model.traverse((part) => {
    if (!(part instanceof Mesh)) return
    part.castShadow = part.receiveShadow = true
    if (part.material instanceof MeshStandardMaterial && part.material.name === "eye") {
      part.material.color = new Color("#1d1720")
    }
  })
  const pivot = new Group()
  pivot.add(model)
  model.position.y = -1.13
  scene.add(pivot)
  startRendering(renderer, { scene, camera, pivot, joints }, signal)
  signal.addEventListener(
    "abort",
    () => {
      // Several meshes share each enamel finish in the exported scene.
      const finishes = new Set<Material>()
      model.traverse((part) => {
        if (!(part instanceof Mesh)) return
        if (part.geometry instanceof BufferGeometry) part.geometry.dispose()
        if (part.material instanceof Material) finishes.add(part.material)
      })
      finishes.forEach((finish) => finish.dispose())
      disposeLights()
      renderer.dispose()
      canvas.width = canvas.height = 0
    },
    { once: true }
  )
}

interface Studio {
  scene: Scene
  camera: OrthographicCamera
  pivot: Group
  joints: ReturnType<typeof rig>
}

function startRendering(renderer: WebGLRenderer, studio: Studio, signal: AbortSignal) {
  const { scene, camera, pivot, joints } = studio
  const canvas = renderer.domElement
  let visible = false,
    frame = 0,
    x = 0,
    y = 0,
    lookX = 0,
    lookY = 0,
    last = 0

  const fine = matchMedia("(pointer: fine)")
  const draw = (now: number) => {
    frame = 0
    if (signal.aborted || !visible || document.hidden || renderer.getContext().isContextLost()) return
    if (now - last >= 1000 / 60 - 1) {
      last = now
      const t = now * 0.001
      const p = Number(canvas.style.getPropertyValue("--travel"))
      x = x + (lookX - x) * 0.09
      y = y + (lookY - y) * 0.09
      pose(joints, t, p, x, y)
      pivot.rotation.y = -0.24 + Math.min(1, p * 1.82) * (Math.PI * 2 + 0.55) + x * 0.13
      pivot.rotation.x = Math.sin(p * Math.PI) * -0.23
      pivot.position.y = Math.sin(t * 1.65) * 0.014 + Math.sin(p * Math.PI) * 0.2
      renderer.render(scene, camera)
      if (canvas.dataset.ready !== "true") canvas.dataset.ready = "true"
    }
    schedule()
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(
      1400,
      Math.round(canvas.clientWidth * Math.min(2, Math.max(1.35, devicePixelRatio)))
    )
    if (size) renderer.setSize(size, size, false)
    schedule()
  })
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  })
  resize.observe(canvas)
  view.observe(canvas)
  canvas.addEventListener("webglcontextrestored", schedule, { signal })
  document.addEventListener("visibilitychange", schedule, { signal })
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!visible || !fine.matches) return
      lookX = (e.clientX * 2) / innerWidth - 1
      lookY = (e.clientY * 2) / innerHeight - 1
    },
    { signal }
  )
  signal.addEventListener(
    "abort",
    () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      view.disconnect()
    },
    { once: true }
  )
}
