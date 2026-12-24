import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Globe, Phone, Mail, MessageSquare } from 'lucide-react'
import { HeroScene } from '../components/Scenes'
import SpotlightCard from '../components/SpotlightCard'
import Reveal, { Floating } from '../components/Reveal'

const stats = [
  ['150+', 'Projects Delivered'],
  ['50+', 'Happy Clients'],
  ['7 Days', 'Average Delivery'],
  ['24/7', 'Support Available'],
]

function Person({ x, y = 320, scale = 1, color, arms }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinecap="round">
      <path d="M-9 -50 L-14 0 M9 -50 L14 0" className="stroke-muted" strokeWidth="10" />
      <rect x="-21" y="-108" width="42" height="64" rx="16" className={color} />
      <circle cy="-127" r="16" className="fill-ink" />
      <path d="M-17 -135 Q0 -156 17 -135" className="fill-none stroke-blue" strokeWidth="8" />
      <path d={arms} className="fill-none stroke-ink" strokeWidth="8" />
    </g>
  )
}

const badges = [
  [Globe, 30, 190, 'text-cyan'],
  [Phone, 135, 20, 'text-blue'],
  [MessageSquare, 320, 25, 'text-cyan'],
  [Mail, 390, 120, 'text-blue'],
]

function TeamArt() {
  return (
    <svg viewBox="0 0 480 340" className="h-auto w-full overflow-visible" role="img" aria-label="Creative tech team collaborating in a browser window">
      <rect x="60" y="70" width="360" height="250" rx="16" className="fill-panel stroke-line" strokeWidth="2" />
      <path d="M60 105 H420" className="stroke-line" strokeWidth="2" />
      {[82, 100, 118].map(x => <circle key={x} cx={x} cy="88" r="5" className="fill-muted" />)}
      <Person x={150} color="fill-blue" arms="M-18 -95 L-42 -125 M18 -95 L32 -65" />
      <Person x={330} color="fill-blue" arms="M-18 -95 L-32 -65 M18 -95 L42 -120" />
      <Person x={240} scale={1.2} color="fill-cyan" arms="M-18 -95 L-38 -65 M18 -95 L38 -65" />
      {badges.map(([Icon, x, y, color], n) => (
        <motion.g key={`${x}-${y}`} animate={{ y: [0, -7, 0] }} transition={{ duration: 3, delay: n * 0.5, repeat: Infinity, ease: 'easeInOut' }}>
          <rect x={x} y={y} width="60" height="60" rx="14" className="fill-bg stroke-line" strokeWidth="2" />
          <Icon x={x + 15} y={y + 15} width={30} height={30} className={color} />
        </motion.g>
      ))}
    </svg>
  )
}

function WorkArt() {
  return (
    <svg viewBox="0 0 800 340" className="h-auto w-full font-head" role="img" aria-label="People building the word WORK together">
      {[['W', 140, 'fill-blue'], ['O', 320, 'fill-cyan'], ['R', 490, 'fill-blue'], ['K', 655, 'fill-cyan']].map(([letter, x, color]) => (
        <text key={letter} x={x} y="245" textAnchor="middle" fontSize="200" fontWeight="700" className={color}>{letter}</text>
      ))}
      <path d="M30 322 H770" className="stroke-line" strokeWidth="4" strokeLinecap="round" />
      <path d="M715 320 L745 150 M765 320 L785 150 M721 285 H771 M728 245 H775 M735 205 H778" className="stroke-muted" strokeWidth="4" />
      <Person x={70} color="fill-cyan" arms="M-18 -95 L-35 -65 M18 -95 L48 -115" />
      <Person x={232} color="fill-blue" arms="M-18 -95 L-35 -130 M18 -95 L40 -125" />
      <Person x={572} color="fill-cyan" arms="M-18 -95 L-40 -105 M18 -95 L50 -125" />
      <Person x={742} y={245} color="fill-blue" arms="M-18 -95 L-55 -90 M18 -95 L25 -65" />
    </svg>
  )
}

export default function About() {
  return (
    <>
      <div className="relative isolate">
        <HeroScene />
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:min-h-[75vh] lg:grid-cols-2">
          <Reveal>
            <h1 className="text-5xl font-bold sm:text-6xl">Who We Are</h1>
            <p className="mt-6 text-xl font-semibold">A creative tech team building smart digital solutions.</p>
            <p className="mt-4 max-w-lg text-lg text-muted">We design and develop web experiences that help businesses grow and ideas come to life.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/#contact" className="btn-primary">Start Your Project</Link>
              <Link to="/#projects" className="btn-ghost">View Our Work</Link>
            </div>
          </Reveal>
          <Reveal delay={0.15}><Floating><TeamArt /></Floating></Reveal>
        </section>
      </div>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([value, label], n) => (
          <Reveal key={label} delay={n * 0.1} scale={0.9}>
            <SpotlightCard className="h-full py-10 text-center">
              <p className="font-head text-5xl font-bold text-cyan">{value}</p>
              <p className="mt-2 text-muted">{label}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </section>

      <Reveal as="figure" className="mx-auto max-w-5xl px-5 py-16 text-center">
        <blockquote className="font-head text-3xl font-bold leading-snug sm:text-5xl">
          "Innovation happens when people from different backgrounds work together."
        </blockquote>
        <figcaption className="mt-6 text-muted">- Reid Hoffman, Co-founder of LinkedIn</figcaption>
      </Reveal>

      <section className="border-b border-line px-5 py-16">
        <Reveal className="mx-auto max-w-5xl"><WorkArt /></Reveal>
      </section>
    </>
  )
}