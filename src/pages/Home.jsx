import { HeroScene } from '../components/Scenes'
import Hero from '../components/Hero'
import Offerings from '../components/Offerings'
import Projects from '../components/Projects'
import TechStack from '../components/TechStack'
import Roadmap from '../components/Roadmap'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <div className="relative isolate"><HeroScene /><Hero /></div><Offerings /><Projects /><TechStack />
      <Roadmap /><Testimonials /><Contact />
    </>
  )
}