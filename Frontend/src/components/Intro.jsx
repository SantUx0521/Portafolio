import { useEffect, useState } from 'react'
import logoUrl from '../assets/logo.png'
import './Intro.css'

const NAME = 'Santiago Useche Tascón'

// Ticks (marcas) del anillo exterior
const ticks = Array.from({ length: 48 }, (_, i) => i * (360 / 48))

export default function Intro({ onOpen, onDone }) {
  // draw -> name -> open -> done
  const [phase, setPhase] = useState('draw')

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onOpen()
      onDone()
      document.body.style.overflow = ''
      return
    }

    const timers = []
    const at = (ms, fn) => timers.push(setTimeout(fn, ms))

    // Espera a que cargue la fuente para que el nombre no "salte"
    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    fontsReady.then(() => {
      at(2400, () => setPhase('name'))
      at(4300, () => { setPhase('open'); onOpen() })
      at(5700, () => { onDone(); document.body.style.overflow = '' })
    })

    return () => {
      timers.forEach(clearTimeout)
      document.body.style.overflow = ''
    }
  }, [])

  const skip = () => {
    if (phase === 'open') return
    setPhase('open')
    onOpen()
    setTimeout(() => { onDone(); document.body.style.overflow = '' }, 1400)
  }

  return (
    <div className={`intro intro--${phase}`} onClick={skip} role="presentation">
      <div className="intro-panel intro-panel--top" />
      <div className="intro-panel intro-panel--bottom" />

      <div className="intro-center">
        <svg className="intro-seal" viewBox="0 0 200 200" aria-hidden="true">
          {/* Anillos que se dibujan */}
          <circle className="draw ring-1" cx="100" cy="100" r="92" pathLength="1" />
          <circle className="draw ring-2" cx="100" cy="100" r="78" pathLength="1" />

          {/* Anillo de marcas que gira */}
          <g className="ticks">
            {ticks.map((deg, i) => (
              <line
                key={deg}
                x1="100" y1="14" x2="100" y2={i % 4 === 0 ? 24 : 19}
                transform={`rotate(${deg} 100 100)`}
                style={{ animationDelay: `${0.6 + i * 0.025}s` }}
              />
            ))}
          </g>

          <image className="intro-logo" href={logoUrl} x="40" y="40" width="120" height="120" />
        </svg>

        <h1 className="display intro-name" aria-label={NAME}>
          {NAME.split('').map((ch, i) => (
            <span key={i} style={{ transitionDelay: `${i * 70}ms` }}>
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h1>

        <div className="intro-bar"><span /></div>
      </div>

      <div className="intro-flash" />
    </div>
  )
}