import { useEffect, useRef } from 'react'
import logoUrl from '../assets/logo.png'

// Partículas azules flotando hacia arriba, como las motas de luz de BOTW.
// Reaccionan suavemente al mouse.
export default function ParticlesBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w, h, raf
    const mouse = { x: -999, y: -999 }
    const logo = new Image()
    logo.src = logoUrl

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()

    const count = Math.min(70, Math.floor(window.innerWidth / 18))
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      vy: -(Math.random() * 0.35 + 0.1),
      vx: (Math.random() - 0.5) * 0.15,
      a: Math.random() * 0.6 + 0.2,
      isLogo: Math.random() < 0.06,
      size: 50,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dist = Math.hypot(dx, dy)
        if (dist < 120) {
          p.x += (dx / dist) * 0.8
          p.y += (dy / dist) * 0.8
        }
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10

        ctx.shadowColor = '#00e5ff'
        ctx.shadowBlur = 12
        if (p.isLogo && logo.complete && logo.naturalWidth > 0) {
          ctx.globalAlpha = p.a
          ctx.drawImage(logo, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size)
          ctx.globalAlpha = 1
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(0, 229, 255, ${p.a})`
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    />
  )
}
