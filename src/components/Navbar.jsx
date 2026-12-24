import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Diamond, Menu, X } from 'lucide-react'
import { navLinks } from '../data/content'
import { Magnetic } from './SpotlightCard'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <Link to="/" onClick={close} className="flex items-center gap-2 font-head font-bold">
          <Diamond size={16} className="text-cyan" /> FLUXURIOUS TECH.
        </Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:pt-0`}>
          {navLinks.map(l => (
            <NavLink key={l.to} to={l.to} onClick={close} className={({ isActive }) => `text-sm hover:text-ink ${isActive ? 'text-cyan' : 'text-muted'}`}>{l.label}</NavLink>
          ))}
          <Magnetic><Link to="/#contact" onClick={close} className="btn-primary">Contact Us</Link></Magnetic>
        </div>
      </nav>
    </header>
  )
}