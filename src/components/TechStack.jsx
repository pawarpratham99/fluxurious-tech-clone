import Section from './Section'
import { stack } from '../data/content'
import SpotlightCard from './SpotlightCard'
import Reveal from './Reveal'

export default function TechStack() {
  return (
    <Section badge="TECH STACK & CAPABILITIES" title="What's Under the Hood" sub="A seamless build process powered by performance-first code, scalable design systems, and clean delivery, because good tech should feel invisible.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map(([Icon, title, text], n) => (
  <Reveal key={title} delay={(n % 3) * 0.1}>
    <SpotlightCard as="article" className="h-full">
      <span className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan"><Icon size={20} /></span>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm text-muted">{text}</p>
    </SpotlightCard>
  </Reveal>
))}
      </div>
    </Section>
  )
}