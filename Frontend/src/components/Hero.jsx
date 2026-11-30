import './Hero.css'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <p className="hero-kicker">Hola, soy</p>
      <h1 className="display hero-name">Santiago Useche Tascón</h1>
      <p className="hero-role">Desarrollador Fullstack</p>
      <div className="hero-actions">
        <a href="#proyectos" className="btn">Ver proyectos</a>
        <a href="#contacto" className="btn btn-ghost">Contacto</a>
      </div>
      <div className="scroll-hint" aria-hidden="true">↓</div>
    </section>
  )
}
