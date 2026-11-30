import useReveal from '../hooks/useReveal'
import ScrollProgressDivider from './ScrollProgressDivider'

export default function Contact() {
  const ref = useReveal()
  return (
    <section id="contacto" style={{ minHeight: '70vh' }}>
      <div ref={ref} className="reveal">
        <h2 className="section-title">Contacto</h2>
        <ScrollProgressDivider />
        <p style={{ color: 'var(--text-dim)', marginBottom: '2rem' }}>
          ¿Tienes un proyecto en mente? Contactame!.
        </p>
        <div className="hero-actions" style={{ animation: 'none', justifyContent: 'flex-start' }}>
          <a className="btn" href="mailto:santux0521@gmail.com">Correo</a>
          <a className="btn btn-ghost" href="https://github.com/SantUx0521" target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn btn-ghost" href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn btn-ghost" href="https://wa.me/573016609839" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>
    </section>
  )
}
