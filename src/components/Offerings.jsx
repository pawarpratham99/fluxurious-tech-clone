import Section from './Section'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'
import { offerings } from '../data/content'

export default function Offerings() {
  return (
    <Section id="offerings" badge="CORE OFFERINGS" title="What We Build" sub="High-performance websites, sleek mobile apps, and powerful backend systems, all delivered with precision.">
      <div className="grid gap-4 md:grid-cols-3">
        {offerings.map(({ title, icon: Icon, image }, n) => (
          <Reveal key={title} delay={n * 0.1}>
            <SpotlightCard as="article" className="h-full">
              <div className="mb-5 grid h-40 place-items-center overflow-hidden rounded-xl border border-line bg-bg">
                {image ? (
                  <img src={image} alt="" loading="lazy" className="h-full w-full object-contain p-3" />
                ) : (
                  <Icon size={56} strokeWidth={1} className="text-cyan" />
                )}
              </div>
              <h3 className="text-xl font-bold">{title}</h3>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}