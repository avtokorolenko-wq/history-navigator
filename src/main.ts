import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { addMikhailovBuilding } from './models/mikhailov-building.js'
import './style.css'

const mount = document.querySelector<HTMLDivElement>('#scene')

if (!mount) {
  throw new Error('Scene container #scene was not found')
}

const scene = new THREE.Scene()
scene.background = new THREE.Color('#c9d5dc')
scene.fog = new THREE.Fog('#c9d5dc', 38, 105)

const camera = new THREE.PerspectiveCamera(
  48,
  mount.clientWidth / mount.clientHeight,
  0.1,
  300
)
camera.position.set(23, 22, 27)

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setSize(mount.clientWidth, mount.clientHeight)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.outputColorSpace = THREE.SRGBColorSpace
mount.appendChild(renderer.domElement)

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.06
controls.minDistance = 9
controls.maxDistance = 75
controls.maxPolarAngle = Math.PI * 0.48
controls.target.set(0, 0, 0)

// Lighting
scene.add(new THREE.HemisphereLight('#eaf3ff', '#69715f', 2.1))

const sunlight = new THREE.DirectionalLight('#fff1d7', 2.5)
sunlight.position.set(-18, 30, 12)
sunlight.castShadow = true
sunlight.shadow.mapSize.set(2048, 2048)
sunlight.shadow.camera.left = -35
sunlight.shadow.camera.right = 35
sunlight.shadow.camera.top = 35
sunlight.shadow.camera.bottom = -35
scene.add(sunlight)

// Neutral blockout ground — not a surveyed historical terrain model.
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(90, 90),
  new THREE.MeshStandardMaterial({ color: '#9b9b80', roughness: 1 })
)
ground.rotation.x = -Math.PI / 2
ground.position.y = -0.08
ground.receiveShadow = true
scene.add(ground)

// Placeholder river strip. Its position and shape are illustrative only.
const river = new THREE.Mesh(
  new THREE.PlaneGeometry(90, 12),
  new THREE.MeshStandardMaterial({
    color: '#789eae',
    roughness: 0.38,
    metalness: 0.08
  })
)
river.rotation.x = -Math.PI / 2
river.position.set(0, 0.015, 19)
scene.add(river)

// Simple blockout streets. They will later be replaced by georeferenced data.
const streetMaterial = new THREE.MeshStandardMaterial({ color: '#c7b99e', roughness: 1 })
function addStreet(x: number, z: number, width: number, length: number, rotation = 0) {
  const street = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.035, length),
    streetMaterial
  )
  street.position.set(x, 0.02, z)
  street.rotation.y = rotation
  street.receiveShadow = true
  scene.add(street)
}

addStreet(-4, -3, 3.2, 48)
addStreet(7, -4, 2.8, 48)
addStreet(0, -11, 38, 2.8)
addStreet(1, 5, 38, 2.8)

// First detailed object: Mikhailov shop, reconstructed from the archival postcard.
// Building dimensions and unseen sides remain provisional pending measured references.
addMikhailovBuilding(scene)

// Neutral neighbouring massing, retained only to give the facade street context.
const neighbourMaterial = new THREE.MeshStandardMaterial({ color: '#aaa08e', roughness: 1 })
for (const [x, z, w, d, h] of [[-12, -5, 6, 8, 8], [13, -5, 7, 8, 7]] as const) {
  const neighbour = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), neighbourMaterial)
  neighbour.position.set(x, h / 2, z)
  neighbour.castShadow = true
  neighbour.receiveShadow = true
  scene.add(neighbour)
}

// Subtle grid for spatial orientation in this early prototype.
const grid = new THREE.GridHelper(90, 45, '#778477', '#a5aa98')
grid.position.y = 0.005
scene.add(grid)

function resize() {
  const width = mount.clientWidth
  const height = mount.clientHeight
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
}

const resizeObserver = new ResizeObserver(resize)
resizeObserver.observe(mount)

renderer.setAnimationLoop(() => {
  controls.update()
  renderer.render(scene, camera)
})

window.addEventListener('beforeunload', () => {
  resizeObserver.disconnect()
  controls.dispose()
  renderer.dispose()
})
