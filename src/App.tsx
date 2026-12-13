import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { HardwareExplorer } from './components/HardwareExplorer'
import { Domains } from './components/Domains'
import { Workflow } from './components/Workflow'
import { CaseStudies } from './components/CaseStudies'
import { Translation } from './components/Translation'
import { Motivation } from './components/Motivation'
import { Closing } from './components/Closing'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Nav />
      <main>
        <Hero />
        <HardwareExplorer />
        <Domains />
        <Workflow />
        <CaseStudies />
        <Translation />
        <Motivation />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}
