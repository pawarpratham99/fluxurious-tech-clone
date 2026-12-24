import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Section from './Section'
import { projects } from '../data/content'
import { AnimatePresence, motion } from 'framer-motion'

export default function Projects() {
  const [i, setI] = useState(0)
  const p = projects[i]
  const move = d => setI(n => (n + d + projects.length) % projects.length)
  return (
    <Section id="projects" badge="PROVEN EXECUTION" title="Featured Projects" sub="Transforming ideas into digital excellence. Here's a glimpse of our latest projects.">
      <div aria-live="polite" className="overflow-x-clip">
  <AnimatePresence mode="wait" initial={false}>
    <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
      <article className="card grid gap-8 md:grid-cols-2" >
        <div className="overflow-hidden rounded-xl border border-line bg-bg">
          <div className="border-b border-line px-4 py-3 text-xs font-bold">{i === 0 ? 'BAYSIDE SPORTS' : 'PREVIEW'}</div>
          <div className="grid h-52 place-items-center bg-gradient-to-br from-blue/20 to-cyan/10 p-6 text-center font-head text-xl font-bold">
            {i === 0 ? 'PROFESSIONAL SPORTS EVENT MANAGEMENT' : 'Preview placeholder'}
          </div>
        </div>
        <div className="self-center">
          <h3 className="text-2xl font-bold">{p.title}</h3>
          <div className="my-3 flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className="pill">{t}</span>)}</div>
          <p className="text-muted">{p.text}</p>
        </div>
      </article>
    </motion.div>
  </AnimatePresence>
      </div>

        <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => move(-1)} className="btn-ghost !p-2" aria-label="Previous project"><ChevronLeft /></button>
        <div className="flex gap-2">
          {projects.map((x, n) => <button key={x.title} onClick={() => setI(n)} aria-label={`Show project ${n + 1}`} className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-cyan' : 'w-2 bg-line'}`} />)}
        </div>
        <span className="text-sm text-muted">{i + 1} / {projects.length}</span>
        <button onClick={() => move(1)} className="btn-ghost !p-2" aria-label="Next project"><ChevronRight /></button>
      </div>
    </Section>
  )
}