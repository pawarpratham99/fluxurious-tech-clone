import { motion } from 'framer-motion'

export default function Reveal({ as = 'div', children, delay = 0, y = 28, x = 0, scale = 1, className }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </Tag>
  )
}

export function Floating({ children, distance = 8, duration = 4, delay = 0 }) {
  return (
    <motion.div animate={{ y: [0, -distance, 0] }} transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}>
      {children}
    </motion.div>
  )
}