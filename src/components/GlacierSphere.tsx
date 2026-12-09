import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export default function GlacierSphere() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglSupported] = useState<boolean>(() => hasWebGL())

  useEffect(() => {
    if (!webglSupported) return
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer | null = null
    let animId = 0

    try {
      const width = container.clientWidth || 380
      const height = container.clientHeight || 380

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
      camera.position.z = 4.2

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(width, height)
      renderer.setClearColor(0x000000, 0)
      container.appendChild(renderer.domElement)

      // Displaced metallic geodesic core
      const geometry = new THREE.IcosahedronGeometry(1.36, 5)
      const posAttr = geometry.attributes.position
      const basePositions = new Float32Array(posAttr.array.length)
      basePositions.set(posAttr.array as Float32Array)

      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#231b1c'),
        metalness: 0.84,
        roughness: 0.28,
        flatShading: false,
      })

      const mesh = new THREE.Mesh(geometry, material)
      scene.add(mesh)

      // Subtle wireframe cage
      const wireGeo = new THREE.IcosahedronGeometry(1.54, 2)
      const wireMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#7ea8c8'),
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      })
      const wireMesh = new THREE.Mesh(wireGeo, wireMat)
      scene.add(wireMesh)

      // Editorial crimson + ice blue + warm key lights
      const ambient = new THREE.AmbientLight(0xf2ece4, 0.45)
      scene.add(ambient)

      const crimsonLight = new THREE.PointLight(0xe04856, 26, 12)
      crimsonLight.position.set(2.6, 1.8, 2.5)
      scene.add(crimsonLight)

      const iceLight = new THREE.PointLight(0x7ea8c8, 18, 12)
      iceLight.position.set(-2.8, -1.6, 2.2)
      scene.add(iceLight)

      const rimLight = new THREE.DirectionalLight(0xffffff, 1.1)
      rimLight.position.set(0, 3, -3)
      scene.add(rimLight)

      let targetX = 0
      let targetY = 0
      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1
        targetX = Math.max(-1, Math.min(1, nx))
        targetY = Math.max(-1, Math.min(1, ny))
      }
      window.addEventListener('pointermove', onPointerMove, { passive: true })

      const handleResize = () => {
        if (!container || !renderer) return
        const w = container.clientWidth || 380
        const h = container.clientHeight || 380
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', handleResize)

      const clock = new THREE.Clock()
      const animate = () => {
        const t = clock.getElapsedTime()

        // Gentle organic vertex undulation
        for (let i = 0; i < posAttr.count; i++) {
          const bx = basePositions[i * 3]
          const by = basePositions[i * 3 + 1]
          const bz = basePositions[i * 3 + 2]
          const wave =
            Math.sin(bx * 2.2 + t * 1.1) *
            Math.cos(by * 2.1 + t * 0.9) *
            Math.sin(bz * 2.3 + t * 0.8) *
            0.09
          const scale = 1 + wave
          posAttr.setXYZ(i, bx * scale, by * scale, bz * scale)
        }
        posAttr.needsUpdate = true
        geometry.computeVertexNormals()

        mesh.rotation.y += (targetX * 0.55 + t * 0.18 - mesh.rotation.y) * 0.04
        mesh.rotation.x += (-targetY * 0.4 - mesh.rotation.x) * 0.04
        wireMesh.rotation.y = -mesh.rotation.y * 0.65
        wireMesh.rotation.x = mesh.rotation.x * 0.65

        renderer?.render(scene, camera)
        animId = requestAnimationFrame(animate)
      }
      animate()

      return () => {
        cancelAnimationFrame(animId)
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('resize', handleResize)
        geometry.dispose()
        material.dispose()
        wireGeo.dispose()
        wireMat.dispose()
        if (renderer) {
          renderer.dispose()
          renderer.domElement.remove()
        }
      }
    } catch {
      // Non-WebGL environments fall back cleanly via hasWebGL() check
    }
  }, [webglSupported])

  if (!webglSupported) {
    return (
      <div
        aria-label="Interactive metallic 3D element fallback"
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 210,
            height: 210,
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 35% 30%, #e04856 0%, #3a2325 38%, #171313 78%)',
            border: '1px solid rgba(126,168,200,0.35)',
            boxShadow: '0 0 60px rgba(224,72,86,0.22)',
          }}
        />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive dark metallic 3D element with crimson and steel-blue lighting"
      style={{ width: '100%', height: '100%', minHeight: 280 }}
    />
  )
}
