import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { HardwareExplorer } from './components/HardwareExplorer'
import { Domains } from './components/Domains'
import { CaseStudies } from './components/CaseStudies'
import { Motivation } from './components/Motivation'
import { Closing } from './components/Closing'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg text-text">
      <div className="pointer-events-none fixed inset-0 circuit-bg opacity-40" aria-hidden />
      <div className="relative">
        <Nav />
        <main>
          <Hero />
          <HardwareExplorer />
          <Domains />
          <CaseStudies />
          <Motivation />
          <Closing />
        </main>
        <Footer />
      </div>
    </div>
  )
}
