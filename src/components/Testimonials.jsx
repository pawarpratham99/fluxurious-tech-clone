import Section from './Section'
import { testimonials } from '../data/content'
import SpotlightCard from './SpotlightCard'
import Reveal from './Reveal'

export default function Testimonials() {
  return (
    <Section badge="TRUST & FEEDBACK" title="Client Success Stories" sub="Don't just take our word for it. Here's what our clients have to say about working with us.">
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map(([initials, name, role, quote], n) => (
<Reveal key={name} delay={n * 0.1}>
    <SpotlightCard as="figure" className="flex h-full flex-col justify-between gap-6">
      <blockquote className="text-sm leading-relaxed">{quote}</blockquote>
      <figcaption className="flex items-center gap-3 border-t border-line pt-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-blue/20 font-head font-bold text-cyan">{initials}</span>
        <span><strong className="block text-sm">{name}</strong><span className="text-xs text-muted">{role}</span></span>
      </figcaption>
    </SpotlightCard>
  </Reveal>
))}
      </div>
    </Section>
  )
}