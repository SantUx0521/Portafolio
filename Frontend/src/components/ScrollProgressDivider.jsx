import { useEffect, useRef } from 'react'

const START = 1.0   // empieza a llenarse cuando el divisor entra por abajo
const END = 0.55    // llega al 100% cuando está al 55% del alto de la pantalla
const EASE = 0.12   // suavidad: menor = más lento y fluido

export default function ScrollProgressDivider() {
  const ref = useRef(null)

  useEffect(() => {
    const divider = ref.current
    if (!divider) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let target = 0
    let current = 0
    let frame = 0

    const measure = () => {
      const { top } = divider.getBoundingClientRect()
      const vh = window.innerHeight
      const raw = (vh * START - top) / (vh * (START - END))
      target = Math.min(1, Math.max(0, raw))
    }

    const render = () => {
      divider.style.setProperty('--fill-progress', `${current * 100}%`)
      divider.style.setProperty('--tip-opacity', current > 0.01 ? 1 : 0)
    }

    const tick = () => {
      current += (target - current) * EASE
      if (Math.abs(target - current) < 0.0005) current = target
      render()
      frame = current === target ? 0 : requestAnimationFrame(tick)
    }

    const onScroll = () => {
      measure()
      if (reduceMotion) { current = target; render(); return }
      if (!frame) frame = requestAnimationFrame(tick)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={ref} className="divider" aria-hidden="true">
      <span className="divider-fill" />
    </div>
  )
}