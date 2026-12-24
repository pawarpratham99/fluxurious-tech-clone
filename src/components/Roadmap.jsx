import Section from './Section'
import { roadmap } from '../data/content'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

export default function Roadmap() {
  return (
    <Section badge="4-WEEK SPRINT ROADMAP" title="How We Deliver Fast" sub="A streamlined, 4-week end-to-end build process, engineered for speed, precision, and full design-to-development readiness.">
      <ol>
        {roadmap.map((r, n) => (
  <Reveal as="li" key={r.week} x={-28} delay={n * 0.08} className="grid md:grid-cols-[120px_1fr]">
    <p className="pt-6 font-head font-bold text-cyan">{r.week}</p>
    <div className="relative border-l border-line py-3 pl-6">
      <span className="absolute -left-1.5 top-10 h-3 w-3 rounded-full bg-cyan" />
      <SpotlightCard className={r.draft ? '!border-dashed' : ''}>
        <h3 className="font-bold">{r.title}</h3>
        <p className="mt-1 text-sm text-blue">{r.sub}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{r.body}</p>
      </SpotlightCard>
    </div>
  </Reveal>
))}
      </ol>
    </Section>
  )
}