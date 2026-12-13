import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { HardwareExplorer } from './components/HardwareExplorer'
import { Domains } from './components/Domains'
import { CaseStudies } from './components/CaseStudies'
import { Motivation } from './components/Motivation'
import { Footer } from './components/Footer'
import { ShellProvider } from './shell/ShellContext'
import { CommandDock } from './shell/CommandDock'

export default function App() {
  return (
    <ShellProvider>
      <div className="relative min-h-screen bg-bg text-text">
        <div className="pointer-events-none fixed inset-0 circuit-bg opacity-40" aria-hidden />
        <div className="relative pb-28 md:pb-24">
          <Nav />
          <main>
            <Hero />
            <HardwareExplorer />
            <Domains />
            <CaseStudies />
            <Motivation />
          </main>
          <Footer />
        </div>
        <CommandDock />
      </div>
    </ShellProvider>
  )
}
