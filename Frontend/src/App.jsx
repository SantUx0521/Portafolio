import { useState } from 'react'
import ParticlesBackground from './components/ParticlesBackground'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './components/Hero.css'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [ready, setReady] = useState(false)

  return (
    <>
      {!introDone && (
        <Intro onOpen={() => setReady(true)} onDone={() => setIntroDone(true)} />
      )}

      <ParticlesBackground />
      {ready && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Contact />
          </main>
        </>
      )}
    </>
  )
}
