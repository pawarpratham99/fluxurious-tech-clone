import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function DiamondCursor() {
  const [enabled, setEnabled] = useState(false)
  const [state, setState] = useState({ visible: false, hover: false, down: false })
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 450, damping: 35, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 450, damping: 35, mass: 0.6 })

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('diamond-cursor')
    const patch = p => setState(s => ({ ...s, ...p }))
    const move = e => {
      x.set(e.clientX)
      y.set(e.clientY)
      const field = e.target.closest('input, textarea, select')
      patch({ visible: !field, hover: !!e.target.closest('a, button, .interactive, .card') })
    }
    const down = () => patch({ down: true })
    const up = () => patch({ down: false })
    const leave = () => patch({ visible: false })
    window.addEventListener('pointermove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      document.documentElement.classList.remove('diamond-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  const { visible, hover, down } = state
  const size = hover ? 52 : 34

  return (
    <div aria-hidden="true" className={`pointer-events-none ${visible ? '' : 'opacity-0'}`}>
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[9999]" style={{ x: sx, y: sy }}>
        <motion.div
          style={{ x: '-50%', y: '-50%' }}
          animate={{ width: size, height: size, rotate: hover ? 135 : 45, scale: down ? 0.7 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className={`border-2 border-cyan shadow-[0_0_14px_rgba(6,182,212,.6)] ${hover ? 'bg-cyan/10 backdrop-blur-[1px]' : ''}`}
        />
      </motion.div>
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[9999]" style={{ x, y }}>
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rotate-45 bg-ink" />
      </motion.div>
    </div>
  )
}