import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useInView, useReducedMotion } from 'framer-motion'

function Scene({ mobile }) {
  const group = useRef()
  const knot = useRef()
  const mouse = useRef({ x: 0, y: 0 })
  const { width } = useThree(s => s.viewport)

  const [nodes, lines] = useMemo(() => {
    const points = Array.from({ length: mobile ? 40 : 90 }, () =>
      [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 3])
    const links = []
    points.forEach((a, i) => points.slice(i + 1).forEach(b => {
      if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1.8) links.push(...a, ...b)
    }))
    return [new Float32Array(points.flat()), new Float32Array(links)]
  }, [mobile])

  useEffect(() => {
    const move = e => {
      mouse.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 }
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame(({ clock }, delta) => {
    group.current.rotation.y += (mouse.current.x * 0.4 - group.current.rotation.y) * 0.04
    group.current.rotation.x += (mouse.current.y * 0.25 - group.current.rotation.x) * 0.04
    group.current.position.y = Math.sin(clock.elapsedTime * 0.4) * 0.15
    knot.current.rotation.x += delta * 0.1
    knot.current.rotation.y += delta * 0.15
  })

  return (
    <group ref={group}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[nodes, 3]} /></bufferGeometry>
        <pointsMaterial color="#06B6D4" size={0.05} transparent opacity={0.7} />
      </points>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#3B82F6" transparent opacity={0.15} />
      </lineSegments>
      <Float speed={1.5} floatIntensity={0.8}>
        <mesh ref={knot} position={[mobile ? 0 : width * 0.25, 0, -1]}>
          <icosahedronGeometry args={[mobile ? 1.3 : 2.2, 1]} />
          <meshStandardMaterial wireframe color="#3B82F6" emissive="#06B6D4" emissiveIntensity={0.3} transparent opacity={0.35} />
        </mesh>
      </Float>
    </group>
  )
}

export default function HeroScene3D() {
  const ref = useRef()
  const visible = useInView(ref)
  const reduced = useReducedMotion()
  const mobile = window.innerWidth < 768
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-60">
      <Canvas style={{ pointerEvents: 'none' }} dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 50 }} frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}>
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 3, 3]} color="#06B6D4" intensity={30} />
        <pointLight position={[-4, -2, 2]} color="#3B82F6" intensity={30} />
        <Scene mobile={mobile} />
      </Canvas>
    </div>
  )
}