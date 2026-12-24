import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useInView, useReducedMotion } from 'framer-motion'

function Wave({ mobile }) {
  const geometry = useRef()
  useFrame(({ clock }) => {
    const p = geometry.current.attributes.position
    const t = clock.elapsedTime * 0.6
    for (let i = 0; i < p.count; i++) {
      p.setZ(i, Math.sin(p.getX(i) * 0.6 + t) * 0.35 + Math.cos(p.getY(i) * 0.8 + t) * 0.25)
    }
    p.needsUpdate = true
  })
  return (
    <mesh rotation={[-1.2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry ref={geometry} args={[30, 12, mobile ? 24 : 56, mobile ? 12 : 24]} />
      <meshBasicMaterial color="#06B6D4" wireframe transparent opacity={0.15} />
    </mesh>
  )
}

export default function WaveBackground3D() {
  const ref = useRef()
  const visible = useInView(ref)
  const reduced = useReducedMotion()
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Canvas style={{ pointerEvents: 'none' }} dpr={[1, 1.5]} camera={{ position: [0, 0, 8] }} frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}>
        <Wave mobile={window.innerWidth < 768} />
      </Canvas>
    </div>
  )
}