import SmoothScroll from './components/SmoothScroll'
import DiamondCursor from './components/DiamondCursor'
import { Routes, Route, } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Stub from './pages/Stub'
import { navLinks } from './data/content'

export default function App() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          {navLinks.filter(l => !['/about', '/services'].includes(l.to)).map(l => (
            <Route key={l.to} path={l.to} element={<Stub title={l.label} />} />
          ))}
          <Route path="*" element={<Stub title="Page not found" />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget />
      <DiamondCursor/>
    </SmoothScroll>
  )
}