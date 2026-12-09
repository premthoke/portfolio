import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import IntroOverlay from './components/IntroOverlay'
import CommandPalette from './components/CommandPalette'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Systems from './components/Systems'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [cmdOpen, setCmdOpen] = useState(false)
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.reveal-block')
      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })
    }, mainRef)

    return () => ctx.revert()
  }, [])

  // Refresh ScrollTrigger measurements once the intro curtain closes and scrolling unlocks
  useEffect(() => {
    if (!showIntro) {
      const id = window.setTimeout(() => {
        ScrollTrigger.refresh()
      }, 120)
      return () => window.clearTimeout(id)
    }
  }, [showIntro])

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setShowIntro(true)
  }

  return (
    <div ref={mainRef} className="spatial-canvas-bg" style={{ minHeight: '100vh' }}>
      {showIntro && <IntroOverlay onDismiss={() => setShowIntro(false)} />}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onReplayIntro={handleReplayIntro}
      />
      <ScrollProgress />
      <Navbar onOpenCommand={() => setCmdOpen(true)} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Systems />
        <Education />
        <Contact />
      </main>
      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  )
}
