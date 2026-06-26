import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

interface Props {
  modelPath?: string
  sensitivity?: number
  rollSensitivity?: number
  damping?: number
  showUI?: boolean
  onLoadComplete?: () => void
  onLoadError?: (error: ErrorEvent) => void
}

export default function Hero3DViewer({
  modelPath = '/assets/colt_1911.glb',
  sensitivity = 0.0012,
  rollSensitivity = 0.0003,
  damping = 0.91,
  showUI = true,
  onLoadComplete,
  onLoadError,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const modelRef = useRef<THREE.Object3D | null>(null)
  const velRef = useRef({ x: 0, y: 0, z: 0 })
  const animFrameRef = useRef(0)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    // Scene — pas de background, laisser le fond hero visible
    const scene = new THREE.Scene()
    scene.background = null

    // Camera
    const w = container.clientWidth
    const h = container.clientHeight || container.clientWidth * 1.25
    const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 1000)
    camera.position.set(0, 0, 5)

    // Renderer — alpha:true pour fond transparent
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setSize(w, h, false)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0) // transparent
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.9

    // Éclairage équilibré — révèle les textures PBR sans surexposer
    const ambient = new THREE.AmbientLight(0xffffff, 0.6)
    const key = new THREE.DirectionalLight(0xffffff, 1.3)
    key.position.set(4, 6, 5)
    const fill = new THREE.DirectionalLight(0xe0962e, 0.45)
    fill.position.set(-5, 2, -3)
    const back = new THREE.DirectionalLight(0xffffff, 0.25)
    back.position.set(0, -2, -6)
    scene.add(ambient, key, fill, back)

    // Chargement GLB — on garde les matériaux/textures d'origine, pas de traverse qui écrase
    const loader = new GLTFLoader()
    loader.load(
      modelPath,
      (gltf) => {
        const model = gltf.scene

        // Auto-scale
        const box = new THREE.Box3().setFromObject(model)
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        model.scale.multiplyScalar(4 / maxDim)

        // Centrage
        box.setFromObject(model)
        model.position.subVectors(model.position, box.getCenter(new THREE.Vector3()))

        scene.add(model)
        modelRef.current = model
        setIsLoading(false)
        onLoadComplete?.()
      },
      undefined,
      (error) => {
        console.error('Erreur chargement GLB:', error)
        setLoadError(true)
        setIsLoading(false)
        onLoadError?.(error as ErrorEvent)
      },
    )

    // Boucle d'animation — rotation 3 axes avec inertie
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate)
      const model = modelRef.current
      if (model) {
        const vel = velRef.current
        model.rotation.x += vel.x
        model.rotation.y += vel.y
        model.rotation.z += vel.z
        vel.x *= damping
        vel.y *= damping
        vel.z *= damping
        if (Math.abs(vel.x) < 0.0001) vel.x = 0
        if (Math.abs(vel.y) < 0.0001) vel.y = 0
        if (Math.abs(vel.z) < 0.0001) vel.z = 0
      }
      renderer.render(scene, camera)
    }
    animate()

    // Interaction — delta de mouvement avec clamp pour éviter l'emballement
    const MAX_VEL = 0.045
    const onPointerMove = (e: PointerEvent) => {
      const vel = velRef.current
      vel.y += e.movementX * sensitivity
      vel.x += e.movementY * sensitivity
      vel.z += e.movementX * rollSensitivity
      vel.x = THREE.MathUtils.clamp(vel.x, -MAX_VEL, MAX_VEL)
      vel.y = THREE.MathUtils.clamp(vel.y, -MAX_VEL, MAX_VEL)
      vel.z = THREE.MathUtils.clamp(vel.z, -MAX_VEL * 0.4, MAX_VEL * 0.4)
    }

    container.addEventListener('pointermove', onPointerMove)

    // Resize
    const ro = new ResizeObserver(() => {
      const nw = container.clientWidth
      const nh = container.clientHeight || nw * 1.25
      camera.aspect = nw / nh
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh, false)
    })
    ro.observe(container)

    return () => {
      cancelAnimationFrame(animFrameRef.current)
      container.removeEventListener('pointermove', onPointerMove)
      ro.disconnect()
      scene.traverse((child) => {
        const mesh = child as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        if (mesh.material) {
          const mat = mesh.material as THREE.MeshStandardMaterial
          if (mat.map) mat.map.dispose()
          mat.dispose()
        }
      })
      renderer.dispose()
    }
  }, [modelPath, sensitivity, rollSensitivity, damping])

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', aspectRatio: '4/5', width: '100%', background: 'transparent', cursor: 'grab', overflow: 'hidden' }}
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%', background: 'transparent' }} />

      {isLoading && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <span style={{ color: 'var(--gold)', fontFamily: 'var(--font-tech)', fontSize: '12px', letterSpacing: '.1em', opacity: 0.7 }}>CHARGEMENT 3D…</span>
        </div>
      )}

      {loadError && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <svg viewBox="0 0 120 120" width={160} height={160} style={{ opacity: .4 }}>
            <circle cx={60} cy={60} r={44} fill="none" stroke="var(--gold)" strokeWidth={1} />
            <path d="M60 8v26M60 86v26M8 60h26M86 60h26" stroke="var(--gold)" strokeWidth={1.4} />
            <circle cx={60} cy={60} r={4} fill="none" stroke="var(--gold)" strokeWidth={1.4} />
          </svg>
        </div>
      )}

      {showUI && !loadError && (
        <>
          <div style={{ position: 'absolute', top: '14px', left: '14px', fontFamily: 'var(--font-tech)', fontSize: '10px', letterSpacing: '.2em', color: 'var(--gold)', opacity: 0.7, pointerEvents: 'none', zIndex: 10 }}>
            UNIT_01 / VISUEL
          </div>
          <div style={{ position: 'absolute', top: '14px', right: '14px', fontFamily: 'var(--font-tech)', fontSize: '10px', letterSpacing: '.2em', color: 'var(--fg-3)', animation: 'blink 2.4s infinite', pointerEvents: 'none', zIndex: 10 }}>
            ● REC
          </div>
          <div style={{ position: 'absolute', bottom: '14px', left: '14px', right: '14px', fontFamily: 'var(--font-tech)', fontSize: '10px', letterSpacing: '.16em', color: 'var(--fg-3)', display: 'flex', justifyContent: 'space-between', pointerEvents: 'none', zIndex: 10 }}>
            <span>[ arme — modèle 3D interactif ]</span>
            <span>INTERACTIVE</span>
          </div>
        </>
      )}
    </div>
  )
}
