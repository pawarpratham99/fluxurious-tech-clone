import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WaveScene } from '../components/Scenes'
import SpotlightCard, { Magnetic } from '../components/SpotlightCard'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronDown, Clock, HelpCircle, Layers, MessageCircle, Sparkles } from 'lucide-react'
import { highlights, steps, workflow, services, faqs } from '../data/servicesData'

// Add your number with country code, digits only
const WHATSAPP = 'https://wa.me/YOUR_NUMBER'

const rise = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } }
const Reveal = ({ children, className }) => <motion.div {...rise} className={className}>{children}</motion.div>
const loop = duration => ({ duration, repeat: Infinity, ease: 'easeInOut' })

function Collapse({ open, children }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Jetpack() {
  return (
    <motion.svg viewBox="0 0 520 380" className="h-auto w-full overflow-visible" role="img" aria-label="Character flying with a jetpack"
      animate={{ y: [-10, 10, -10], x: [-4, 8, -4], rotate: [-2, 3, -2] }} transition={loop(3.5)}>
      <g transform="rotate(-18 260 200)" strokeLinecap="round" strokeLinejoin="round">
        <motion.g style={{ originX: 1, originY: 0.5 }} className="drop-shadow-[0_0_18px_#06B6D4]"
          animate={{ scaleX: [1, 1.3, 0.85, 1.15, 1], scaleY: [1, 0.85, 1.1, 0.9, 1], opacity: [1, 0.8, 1, 0.85, 1] }} transition={loop(0.45)}>
          <path d="M172 126 Q110 108 40 148 Q115 156 172 170 Z" className="fill-cyan" />
          <path d="M172 138 Q135 132 95 149 Q140 152 172 158 Z" className="fill-ink" />
        </motion.g>
        <path d="M210 215 L150 225 L100 215 M215 230 L165 260 L110 265" className="fill-none stroke-blue" strokeWidth="30" />
        <rect x="190" y="170" width="145" height="70" rx="35" className="fill-ink" />
        <rect x="168" y="132" width="22" height="32" rx="6" className="fill-muted" />
        <rect x="184" y="120" width="132" height="56" rx="26" className="fill-blue" />
        <path d="M215 133 H285 M215 162 H285" className="stroke-cyan" strokeWidth="6" />
        <circle cx="362" cy="172" r="40" fill="#F2B8A0" />
        <path d="M322 172 Q318 122 370 128 Q405 133 402 160 Q365 145 345 180 Z" className="fill-blue" />
        <circle cx="382" cy="170" r="5" className="fill-bg" />
        <path d="M370 190 Q382 202 394 186" className="fill-none stroke-bg" strokeWidth="5" />
        <path d="M305 205 L440 180 M265 220 L300 280 L360 275" className="fill-none stroke-muted" strokeWidth="24" />
        <circle cx="455" cy="177" r="18" fill="#F2B8A0" />
        <circle cx="374" cy="274" r="17" fill="#F2B8A0" />
      </g>
    </motion.svg>
  )
}

function ServiceCard({ s }) {
  const [open, setOpen] = useState(false)
  const Icon = s.icon
  return (
    <SpotlightCard className="flex flex-col gap-5">
      <div className="flex justify-between">
        <span className="pill">{s.badge}</span>
        <span className="flex items-center gap-1 text-xs text-muted"><Clock size={14} />{s.days}</span>
      </div>
      <div className="flex gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue to-cyan"><Icon size={22} /></span>
        <div><h3 className="text-xl font-bold">{s.title}</h3><p className="mt-1 text-sm text-muted">{s.desc}</p></div>
      </div>
      <div className="flex flex-wrap gap-2">{s.tech.map(t => <span key={t} className="rounded-md border border-line bg-bg px-2 py-1 text-xs">{t}</span>)}</div>
      <div className="border-t border-line pt-4">
        <p className="mb-3 text-xs font-bold text-cyan">KEY HIGHLIGHTS</p>
        <ul className="space-y-2 text-sm">{s.points.map(x => <li key={x} className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan" />{x}</li>)}</ul>
      </div>
      <div className="rounded-xl border border-blue/30 bg-blue/10 p-4">
        <p className="mb-1 flex items-center gap-2 text-xs font-bold text-cyan"><Layers size={14} />PACKAGE OUTPUT</p>
        <p className="text-sm font-semibold">{s.output}</p>
      </div>
      <div className="border-t border-dashed border-line pt-4">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full justify-between text-sm font-semibold text-cyan">
          View Sprint Workflow (5 steps) <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
        </button>
        <Collapse open={open}>
          <ol className="list-decimal space-y-1 pl-5 pt-3 text-sm text-muted">{workflow.map(w => <li key={w}>{w}</li>)}</ol>
        </Collapse>
      </div>
      <Link to="/#contact" className="btn-ghost w-full">Start This Project <ArrowRight size={16} /></Link>
    </SpotlightCard>
  )
}

function Tabs({ items, value, onChange }) {
  return (
    <div className="mb-10 flex flex-wrap justify-center gap-2">
      {items.map(([name, count]) => (
        <button key={name} onClick={() => onChange(name)} aria-pressed={value === name} className={value === name ? 'btn-primary' : 'btn-ghost'}>
          {name}{count && <span className="text-xs opacity-70">({count})</span>}
        </button>
      ))}
    </div>
  )
}

export default function Services() {
  const [cat, setCat] = useState('All')
  const [topic, setTopic] = useState('All')
  const [openFaq, setOpenFaq] = useState(faqs[0][2])

  const cats = ['All', 'Development', 'Design', 'Business', 'AI', 'Marketing']
    .map(c => [c, c === 'All' ? services.length : services.filter(s => s.category === c).length])

  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto grid max-w-6xl items-center gap-12 overflow-hidden px-5 py-16 lg:min-h-[75vh] lg:grid-cols-2">
        <Reveal>
          <h1 className="text-4xl font-bold sm:text-6xl">Everything You Need to Launch</h1>
          <p className="mt-6 max-w-lg text-lg text-muted">From design to deployment, our services are built to bring your ideas to life with clarity and care.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/#contact" className="btn-primary">Start Your Project</Link>
            <Link to="/#projects" className="btn-ghost">View Projects</Link>
          </div>
        </Reveal>
        <Reveal><Jetpack /></Reveal>
      </section>
      

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center">
          <span className="pill inline-flex items-center gap-2"><Sparkles size={14} />Tailored Engineering & Design</span>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">Everything You Need to Build, <span className="text-cyan">Launch & Scale</span></h2>
          <p className="mt-4 text-muted">All deliverables, tech stacks, and features clearly defined upfront: no guesswork, no bloated timelines.</p>
        </Reveal>
        <Reveal className="mb-10 grid gap-5 rounded-2xl border border-line bg-panel p-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(([Icon, title, text]) => (
            <div key={title} className="flex items-center gap-3">
              <Icon className="shrink-0 text-cyan" />
              <div><p className="text-sm font-bold">{title}</p><p className="text-xs text-muted">{text}</p></div>
            </div>
          ))}
        </Reveal>
        <Tabs items={cats} value={cat} onChange={setCat} />
        <motion.div layout className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {services.filter(s => cat === 'All' || s.category === cat).map(s => (
              <motion.div key={s.title} layout {...rise} viewport={{ once: true, amount: 0.1 }} exit={{ opacity: 0, scale: 0.95 }}>
                <ServiceCard s={s} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-bold text-cyan">HOW WE EXECUTE</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-5xl">Our 5-Step Rapid Delivery Method</h2>
          <p className="mt-4 text-muted">From initial brief to production launch with absolute precision, daily clarity, and zero stress.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([Icon, title, text], i) => (
            <Reveal key={title}>
              <SpotlightCard className="card h-full">
                <div className="mb-5 flex justify-between"><span className="font-head font-bold text-cyan">0{i + 1}</span><Icon size={22} className="text-blue" /></div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <Reveal className="mb-10 text-center">
          <span className="pill inline-flex items-center gap-2"><HelpCircle size={14} />CLEAR ANSWERS & TRANSPARENCY</span>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">Frequently Asked <span className="text-cyan">Questions</span></h2>
          <p className="mt-4 text-muted">Everything you need to know about our 4-week delivery sprints, engineering standards, deliverables, and guarantees.</p>
        </Reveal>
        <Tabs items={[['All'], ['Process & Speed'], ['Tech & Ownership'], ['Pricing & Support']]} value={topic} onChange={setTopic} />
        <div className="space-y-4">
          {faqs.filter(f => topic === 'All' || f[0] === topic).map(([group, Icon, q, a, tags = []]) => {
            const open = openFaq === q
            return (
              <Reveal key={q}>
                <div className={`rounded-2xl border bg-panel ${open ? 'border-cyan/50' : 'border-line'}`}>
                  <button onClick={() => setOpenFaq(open ? null : q)} aria-expanded={open} className="flex w-full items-center gap-4 p-5 text-left">
                    <Icon size={20} className="shrink-0 text-cyan" />
                    <span className="flex-1"><span className="block text-xs font-bold uppercase text-blue">{group}</span><span className="font-head font-bold">{q}</span></span>
                    <ChevronDown size={18} className={`shrink-0 transition ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <Collapse open={open}>
                    <div className="border-t border-line p-5 text-sm leading-relaxed text-muted">
                      {a}
                      {tags.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{tags.map(t => <span key={t} className="pill inline-flex items-center gap-1"><CheckCircle2 size={12} />{t}</span>)}</div>}
                    </div>
                  </Collapse>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <Reveal className="flex flex-col gap-8 rounded-3xl border border-blue/30 bg-gradient-to-br from-panel to-blue/10 p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-lg">
            <p className="text-sm font-bold text-cyan">STILL HAVE QUESTIONS?</p>
            <h2 className="mt-2 text-3xl font-bold">Speak directly with our technical team</h2>
            <p className="mt-3 text-muted">Get immediate clarity on your project scope, architecture, or custom requirements without any sales pressure.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn border border-green-500/50 bg-green-500/10 text-green-400"><MessageCircle size={18} />Chat on WhatsApp</a>
            <Link to="/#contact" className="btn-primary">Book Discovery Call <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>
      <Magnetic><Link to="/#contact" className="btn-primary">Book Discovery Call <ArrowRight size={16} /></Link></Magnetic>
    </MotionConfig>
  )
}