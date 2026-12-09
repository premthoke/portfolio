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

export default function NeuralCore3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglSupported] = useState<boolean>(() => hasWebGL())

  useEffect(() => {
    if (!webglSupported) return
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer | null = null
    let animId = 0

    try {
      const width = container.clientWidth || 400
      const height = container.clientHeight || 400

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
      camera.position.z = 5.1

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(width, height)
      renderer.setClearColor(0x000000, 0)
      container.appendChild(renderer.domElement)

      const rootGroup = new THREE.Group()
      scene.add(rootGroup)

      // 1. Inner faceted metallic neural core
      const coreGeo = new THREE.IcosahedronGeometry(1.02, 1)
      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#14192e'),
        emissive: new THREE.Color('#1e1b4b'),
        emissiveIntensity: 0.65,
        metalness: 0.85,
        roughness: 0.22,
        flatShading: true,
      })
      const coreMesh = new THREE.Mesh(coreGeo, coreMat)
      rootGroup.add(coreMesh)

      // 2. Outer neural geodesic lattice
      const latticeGeo = new THREE.IcosahedronGeometry(1.24, 2)
      const latticeMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#818cf8'),
        wireframe: true,
        transparent: true,
        opacity: 0.34,
      })
      const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat)
      rootGroup.add(latticeMesh)

      // 3. Two tilted orbital rings + satellite nodes
      const ring1Geo = new THREE.TorusGeometry(1.72, 0.016, 12, 96)
      const ring1Mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#22d3ee'),
        transparent: true,
        opacity: 0.68,
      })
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
      ring1.rotation.set(Math.PI / 3.2, Math.PI / 6, 0)
      rootGroup.add(ring1)

      const ring2Geo = new THREE.TorusGeometry(2.04, 0.012, 12, 96)
      const ring2Mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#6366f1'),
        transparent: true,
        opacity: 0.52,
      })
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
      ring2.rotation.set(-Math.PI / 2.8, Math.PI / 4, Math.PI / 5)
      rootGroup.add(ring2)

      // Satellite nodes attached to rings
      const satGeo = new THREE.SphereGeometry(0.065, 14, 14)
      const satCyan = new THREE.MeshBasicMaterial({ color: new THREE.Color('#22d3ee') })
      const satIndigo = new THREE.MeshBasicMaterial({ color: new THREE.Color('#818cf8') })
      const node1 = new THREE.Mesh(satGeo, satCyan)
      node1.position.set(1.72, 0, 0)
      ring1.add(node1)

      const node2 = new THREE.Mesh(satGeo, satIndigo)
      node2.position.set(-2.04, 0, 0)
      ring2.add(node2)

      // 4. Floating particle starfield
      const particleCount = 160
      const positions = new Float32Array(particleCount * 3)
      for (let i = 0; i < particleCount; i++) {
        const radius = 2.1 + Math.random() * 1.9
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i * 3 + 2] = radius * Math.cos(phi)
      }
      const ptsGeo = new THREE.BufferGeometry()
      ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const ptsMat = new THREE.PointsMaterial({
        color: new THREE.Color('#7dd3fc'),
        size: 0.036,
        transparent: true,
        opacity: 0.72,
      })
      const particles = new THREE.Points(ptsGeo, ptsMat)
      scene.add(particles)

      // 5. Studio lighting (Indigo + Cyan + Cool Rim)
      const ambient = new THREE.AmbientLight(0xe2e8f0, 0.55)
      scene.add(ambient)

      const indigoLight = new THREE.PointLight(0x6366f1, 28, 14)
      indigoLight.position.set(2.8, 2.2, 2.8)
      scene.add(indigoLight)

      const cyanLight = new THREE.PointLight(0x22d3ee, 22, 14)
      cyanLight.position.set(-2.8, -1.8, 2.4)
      scene.add(cyanLight)

      const rimLight = new THREE.DirectionalLight(0xffffff, 1.0)
      rimLight.position.set(0, 3.5, -3)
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

      const onResize = () => {
        if (!container || !renderer) return
        const w = container.clientWidth || 400
        const h = container.clientHeight || 400
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', onResize)

      const clock = new THREE.Clock()
      const animate = () => {
        const t = clock.getElapsedTime()

        coreMesh.rotation.y = t * 0.28
        coreMesh.rotation.x = Math.sin(t * 0.35) * 0.25
        latticeMesh.rotation.y = -t * 0.18
        latticeMesh.rotation.z = t * 0.12

        ring1.rotation.z = t * 0.45
        ring2.rotation.z = -t * 0.34
        particles.rotation.y = t * 0.06

        rootGroup.rotation.y += (targetX * 0.55 - rootGroup.rotation.y) * 0.05
        rootGroup.rotation.x += (-targetY * 0.42 - rootGroup.rotation.x) * 0.05

        renderer?.render(scene, camera)
        animId = requestAnimationFrame(animate)
      }
      animate()

      return () => {
        cancelAnimationFrame(animId)
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('resize', onResize)
        coreGeo.dispose()
        coreMat.dispose()
        latticeGeo.dispose()
        latticeMat.dispose()
        ring1Geo.dispose()
        ring1Mat.dispose()
        ring2Geo.dispose()
        ring2Mat.dispose()
        satGeo.dispose()
        satCyan.dispose()
        satIndigo.dispose()
        ptsGeo.dispose()
        ptsMat.dispose()
        if (renderer) {
          renderer.dispose()
          renderer.domElement.remove()
        }
      }
    } catch {
      // Fall back cleanly if WebGL context creation fails
    }
  }, [webglSupported])

  if (!webglSupported) {
    return (
      <div
        role="img"
        aria-label="3D neural core emblem"
        style={{
          width: '100%',
          height: '100%',
          minHeight: 300,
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
              'radial-gradient(circle at 35% 30%, #22d3ee 0%, #4f46e5 44%, #07080d 80%)',
            border: '1px solid rgba(129,140,248,0.45)',
            boxShadow: '0 0 70px rgba(99,102,241,0.35)',
          }}
        />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D neural geodesic core with orbital rings and particle field"
      style={{ width: '100%', height: '100%', minHeight: 310 }}
    />
  )
}
