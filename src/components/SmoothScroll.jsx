import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export default function SmoothScroll({ children }) {
  const lenis = useRef(null)
  const { pathname, hash, key } = useLocation()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis.current = new Lenis({ autoRaf: true, lerp: 0.1, allowNestedScroll: true })
    return () => { lenis.current.destroy(); lenis.current = null }
  }, [])

  useEffect(() => {
    const el = hash && document.querySelector(hash)
    const top = el ? el.getBoundingClientRect().top + window.scrollY - 80 : 0
    if (lenis.current) {
      lenis.current.resize()
      lenis.current.scrollTo(top, { immediate: !el })
    } else window.scrollTo(0, top)
  }, [pathname, hash, key])

  return (
    <>
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-cyan shadow-[0_0_8px_#06B6D4]" />
      {children}
    </>
  )
}