import { motion, useMotionValue, useSpring } from 'framer-motion'

function usePull(strengthX, strengthY) {
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const move = e => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientX - r.left) / r.width - 0.5) * strengthX)
    y.set(((e.clientY - r.top) / r.height - 0.5) * strengthY)
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  const reset = () => { x.set(0); y.set(0) }
  return { x, y, move, reset }
}

export default function SpotlightCard({ as = 'div', className = '', children }) {
  const { x, y, move, reset } = usePull(6, -6)
  const Tag = motion[as]
  return (
    <Tag onPointerMove={move} onPointerLeave={reset} whileHover={{ y: -4 }} style={{ rotateY: x, rotateX: y, transformPerspective: 900 }} className={`card group relative ${className}`}>
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(280px_at_var(--x)_var(--y),rgba(6,182,212,.14),transparent)] opacity-0 transition-opacity group-hover:opacity-100" />
    </Tag>
  )
}

export function Magnetic({ children }) {
  const { x, y, move, reset } = usePull(14, 10)
  return <motion.div onPointerMove={move} onPointerLeave={reset} style={{ x, y }} className="inline-flex w-fit">{children}</motion.div>
}