import { Link } from 'react-router-dom'
import { ArrowUpRight, Diamond, Mail, MapPin, Phone, ShieldCheck, Sparkles } from 'lucide-react'
import { WaveScene } from './Scenes'
import Reveal from './Reveal'

const solutions = ['Web App Development', 'UI/UX & Design Systems', 'Mobile Apps (iOS & Android)', 'Backend & Database Systems', 'Cloud & DevOps Deployment', 'AI Chatbots & Automation']
  .map(label => [label, '/services'])

const company = [
  ['Home Overview', '/'],
  ['About Our Studio', '/about'],
  ['Featured Case Studies', '/#projects'],
  ['Sprint Pricing', '/pricing'],
  ['Schedule a Briefing', '/#contact'],
]

const standards = [
  [ShieldCheck, '100% IP Ownership', 'Full code repository & Figma source handover'],
  [Sparkles, '4–Week Production Handover', 'From kickoff to live verified deployment'],
]

const pillButton = 'inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-sm font-semibold transition hover:border-cyan active:scale-95'

function Heading({ children }) {
  return (
    <h2 className="mb-5 text-sm font-bold tracking-widest">
      {children}
      <span className="mt-2 block h-0.5 w-6 bg-cyan" />
    </h2>
  )
}

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <Heading>{title}</Heading>
      <ul className="space-y-3 text-sm text-muted">
        {links.map(([label, to]) => (
          <li key={label}><Link to={to} className="transition hover:text-cyan">{label}</Link></li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-bg">
      <WaveScene />
      <div className="mx-auto max-w-6xl px-5 pb-28 pt-10">
        <Reveal className="flex flex-col items-start gap-4 border-b border-line pb-10 md:flex-row md:items-center md:justify-between">
          <p className="inline-flex items-center gap-3 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-300">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>
            Accepting Q2/Q3 Projects • Rapid 4–Week Sprints
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://wa.me/918591903004" target="_blank" rel="noreferrer" className={pillButton}>
              WhatsApp Direct <ArrowUpRight size={16} />
            </a>
            <a href="mailto:fluxurioustech@gmail.com" className={`${pillButton} break-all`}>
              <Mail size={16} className="shrink-0" /> fluxurioustech@gmail.com
            </a>
          </div>
        </Reveal>

        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <Link to="/" className="flex items-center gap-2 font-head text-lg font-bold">
              <Diamond size={16} className="text-cyan" /> FLUXURIOUS TECH.
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted">Custom digital products and high-performance MVPs, designed with serious intent and delivered in structured 4–week sprints.</p>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-cyan/30 bg-cyan/10 p-4 text-sm font-semibold text-cyan">
              <Sparkles size={20} className="shrink-0" />
              Direct Founder & Senior Engineer Access
            </div>
          </Reveal>

          <Reveal delay={0.1}><LinkColumn title="SOLUTIONS" links={solutions} /></Reveal>
          <Reveal delay={0.2}><LinkColumn title="COMPANY" links={company} /></Reveal>

          <Reveal delay={0.3}>
            <Heading>STUDIO STANDARDS</Heading>
            <ul className="space-y-4">
              {standards.map(([Icon, title, text]) => (
                <li key={title} className="flex gap-3">
                  <Icon size={18} className="mt-0.5 shrink-0 text-cyan" />
                  <div>
                    <p className="text-sm font-bold">{title}</p>
                    <p className="mt-1 text-xs text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-3 border-t border-dashed border-line pt-6 text-sm text-muted">
              <p className="flex gap-3"><MapPin size={18} className="shrink-0 text-cyan" />Thane, Mumbai Metro, India</p>
              <a href="tel:+918591903004" className="flex gap-3 transition hover:text-cyan">
                <Phone size={18} className="shrink-0 text-cyan" />+91 8591903004
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  )
}