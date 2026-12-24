import { Link } from 'react-router-dom'
import { Search, Home, BarChart3, Users, CheckCircle2 } from 'lucide-react'
import { teams } from '../data/content'
import { Magnetic } from './SpotlightCard'
import { WaveScene } from './Scenes'
import { Floating } from './Reveal'

export default function Hero() {
  return (
    
      <div className="relative isolate"><WaveScene />
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="pill">RAPID MVP & DIGITAL PRODUCT STUDIO</span>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-6xl">
            Launch-Ready Websites & Apps. <span className="text-cyan">MVPs Built in 1 Week*</span>
          </h1>
          <p className="mt-5 text-lg text-muted">Custom digital products, designed with precision and delivered with speed: no shortcuts, no compromises.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><Link to="/#contact" className="btn-primary">Start a Project</Link></Magnetic>
            <Link to="/#offerings" className="btn-ghost">Explore Pages</Link>
          </div>
        </div>
        <Floating>
        <div className="card flex gap-4 !p-4" aria-label="Dashboard preview">
          <aside className="flex flex-col gap-5 border-r border-line pr-4 text-muted">
            <Home size={18} className="text-cyan" /><BarChart3 size={18} /><Users size={18} />
          </aside>
          <div className="min-w-0 flex-1 space-y-4">
            <div className="field flex items-center gap-2 text-muted"><Search size={14} /> Search</div>
            <div className="grid grid-cols-2 gap-3">
              {[['Contacted', 1770], ['Opened', 838]].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line bg-bg p-4">
                  <p className="text-xs text-muted">{k}:</p><p className="font-head text-2xl font-bold">{v}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-line bg-bg p-4">
              <p className="mb-3 text-sm font-semibold">Analytic</p>
              <div className="flex h-28 items-end gap-2">
                {[40, 65, 50, 80, 60, 92, 74].map((h, i) => <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-gradient-to-t from-blue to-cyan" />)}
              </div>
            </div>
          </div>
        </div>
        </Floating>
      </div>
      <div className="mt-16 border-t border-line pt-8">
        <p className="mb-5 text-sm text-muted">Suitable For High-Growth Teams Like</p>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {teams.map(t => <li key={t} className="flex items-center gap-2 text-sm"><CheckCircle2 size={16} className="shrink-0 text-cyan" />{t}</li>)}
        </ul>
      </div>
    </section>
    </div>
  )
}