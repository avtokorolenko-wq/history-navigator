import * as THREE from 'three'

/**
 * First visual reconstruction of the Mikhailov shop facade.
 * Reference: postcard "Воронеж. № 11. Дворянская улица",
 * dated by the source to late 19th–early 20th century.
 *
 * This is a visual blockout, not a measured survey:
 * dimensions and hidden sides are provisional. Only visible facade
 * features are modelled; uncertain details are intentionally restrained.
 */
export function addMikhailovBuilding(scene: THREE.Scene) {
  const group = new THREE.Group()
  group.name = 'Mikhailov shop — photographic reconstruction'

  const brick = new THREE.MeshStandardMaterial({ color: '#8a6250', roughness: 0.94 })
  const brickLight = new THREE.MeshStandardMaterial({ color: '#a47a62', roughness: 0.92 })
  const stone = new THREE.MeshStandardMaterial({ color: '#c6b49a', roughness: 0.9 })
  const dark = new THREE.MeshStandardMaterial({ color: '#34302b', roughness: 0.9 })
  const glass = new THREE.MeshStandardMaterial({ color: '#52666a', roughness: 0.28, metalness: 0.12 })
  const wood = new THREE.MeshStandardMaterial({ color: '#49372d', roughness: 0.9 })
  const signMat = new THREE.MeshStandardMaterial({ color: '#302b25', roughness: 0.85 })
  const windowTrim = new THREE.MeshStandardMaterial({ color: '#d0bda0', roughness: 0.88 })

  function box(name: string, w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material, parent = group) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
    mesh.name = name
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  // Main three-storey masonry volume; depth and dimensions are provisional.
  box('Main masonry volume', 13.2, 12.2, 7.2, 0, 6.1, 0, brick)

  // Street-level shopfronts: tall glazed bays and solid piers.
  const groundY = 1.65
  for (let i = 0; i < 5; i++) {
    const x = -5.0 + i * 2.5
    box(`Shopfront pier ${i + 1}`, 0.22, 3.25, 0.28, x - 1.0, groundY, 3.68, stone)
    box(`Shopfront glass ${i + 1}`, 1.75, 2.35, 0.10, x, 1.55, 3.67, glass)
    box(`Shopfront lower panel ${i + 1}`, 1.75, 0.55, 0.16, x, 0.38, 3.72, wood)
    box(`Shopfront lintel ${i + 1}`, 2.0, 0.18, 0.32, x, 2.85, 3.68, stone)
  }
  box('Shopfront base course', 13.35, 0.32, 0.38, 0, 0.18, 3.7, stone)
  box('Ground floor cornice', 13.45, 0.38, 0.48, 0, 3.35, 3.68, stone)

  // Two upper residential/storey levels with vertically aligned windows.
  for (let floor = 0; floor < 2; floor++) {
    const y = floor === 0 ? 5.25 : 8.75
    const width = floor === 0 ? 1.22 : 1.12
    const height = floor === 0 ? 2.0 : 1.85
    for (let i = 0; i < 6; i++) {
      const x = -5.25 + i * 2.1
      box(`Floor ${floor + 2} window recess ${i + 1}`, width + 0.32, height + 0.34, 0.18, x, y, 3.66, dark)
      box(`Floor ${floor + 2} window glass ${i + 1}`, width, height, 0.12, x, y, 3.78, glass)
      box(`Floor ${floor + 2} window sill ${i + 1}`, width + 0.5, 0.16, 0.34, x, y - height / 2 - 0.12, 3.78, windowTrim)
      box(`Floor ${floor + 2} window lintel ${i + 1}`, width + 0.34, 0.18, 0.3, x, y + height / 2 + 0.16, 3.76, stone)
      box(`Window mullion vertical ${i + 1}`, 0.07, height, 0.08, x, y, 3.88, windowTrim)
      box(`Window mullion horizontal ${i + 1}`, width, 0.07, 0.08, x, y, 3.88, windowTrim)
    }
  }

  // String courses and upper cornice, visible in the archival photograph.
  for (const y of [4.0, 7.15, 10.45, 11.9]) {
    box(`Horizontal masonry course ${y}`, 13.5, 0.2, 0.42, 0, y, 3.66, stone)
  }

  // Restrained parapet and raised central roof ornament; exact profile to be refined
  // against a higher-resolution, date-confirmed facade photograph.
  box('Parapet base', 13.3, 0.55, 0.65, 0, 12.35, 3.25, brickLight)
  box('Raised central attic', 4.3, 1.35, 0.62, 0.2, 13.15, 3.22, brick)
  const pediment = new THREE.Mesh(
    new THREE.ConeGeometry(2.25, 1.2, 4),
    brickLight
  )
  pediment.name = 'Central roof pediment'
  pediment.rotation.y = Math.PI / 4
  pediment.scale.set(1, 0.72, 0.22)
  pediment.position.set(0.2, 14.05, 3.2)
  pediment.castShadow = true
  group.add(pediment)

  // Shop signboard, based on the legible "МИХАЙЛОВЪ" sign in the photograph.
  box('Mikhailov shop sign', 3.6, 0.55, 0.18, -2.0, 3.72, 4.0, signMat)
  const signText = makeText('МИХАЙЛОВЪ', '#ead9b8')
  signText.position.set(-2.0, 3.72, 4.105)
  group.add(signText)

  // Simple fabric awnings over the shop windows; color is interpretive.
  for (let i = 0; i < 4; i++) {
    const x = -4.7 + i * 2.7
    const awning = box(`Shop awning ${i + 1}`, 2.25, 0.12, 1.15, x, 2.75, 4.22, wood)
    awning.rotation.x = -0.12
  }

  // Free-standing street clock in front of the shop, as seen in the postcard.
  const clock = new THREE.Group()
  clock.name = 'Mikhailov street clock — approximate'
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 3.1, 12), dark)
  post.position.set(0, 1.55, 0)
  post.castShadow = true
  clock.add(post)
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.16, 0.22), dark)
  bracket.position.set(0, 3.0, 0)
  clock.add(bracket)
  for (const x of [-0.48, 0.48]) {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.82, 0.24), wood)
    housing.position.set(x, 3.52, 0)
    clock.add(housing)
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.34, 32), stone)
    face.position.set(x, 3.52, 0.132)
    clock.add(face)
    const rim = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.39, 32), dark)
    rim.position.set(x, 3.52, 0.145)
    clock.add(rim)
    const hand1 = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.23, 0.025), dark)
    hand1.position.set(x, 3.56, 0.17)
    hand1.rotation.z = 0.45
    clock.add(hand1)
    const hand2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.035, 0.025), dark)
    hand2.position.set(x + 0.03, 3.49, 0.17)
    clock.add(hand2)
  }
  clock.position.set(-4.8, 0, 5.5)
  group.add(clock)

  // Pavement apron only; the street layout remains a separate blockout layer.
  box('Building pavement apron', 14.5, 0.12, 2.4, 0, 0.02, 5.0, stone)

  group.position.set(0, 0, -3)
  scene.add(group)
  return group
}

function makeText(text: string, color: string) {
  // Lightweight sign lettering built from a canvas texture.
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 96
  const context = canvas.getContext('2d')
  if (context) {
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = color
    context.font = 'bold 48px Georgia, serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(text, canvas.width / 2, canvas.height / 2)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return new THREE.Mesh(
    new THREE.PlaneGeometry(3.45, 0.48),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide })
  )
}
