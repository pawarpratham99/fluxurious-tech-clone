import Section from './Section'
import { offerings } from '../data/content'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

export default function Offerings() {
  return (
    <Section id="offerings" badge="CORE OFFERINGS" title="What We Build" sub="High-performance websites, sleek mobile apps, and powerful backend systems, all delivered with precision.">
      <div className="grid gap-4 md:grid-cols-3">
       {offerings.map(({ title, icon: Icon }, n) => (
  <Reveal key={title} delay={n * 0.1}>
    <SpotlightCard as="article" className="h-full">
      <div className="mb-5 h-40 rounded-xl border border-line bg-bg p-3">
        <div className="h-2 w-12 rounded bg-line" />
        <div className="grid h-full place-items-center pb-3"><Icon size={56} strokeWidth={1} className="text-cyan" /></div>
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
    </SpotlightCard>
  </Reveal>
))}
      </div>
    </Section>
  )
}