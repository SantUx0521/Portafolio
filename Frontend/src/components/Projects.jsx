import useReveal from '../hooks/useReveal'
import ScrollProgressDivider from './ScrollProgressDivider'
import './Projects.css'

const projects = [
  {
    title: 'Multivision - Catálogo',
    description: 'Catálogo web para una tienda de gafas con filtros, disponibilidad y pedido por WhatsApp.',
    tags: ['React', 'Google Drive', 'WhatsApp'],
    link: 'https://multivision-catalogo.vercel.app',
  },
  {
    title: 'PugVania',
    description: 'Videojuego 2D tipo metroidvania creado en Unity hecho en solitario',
    tags: ['Unity', 'C#'],
    link: 'https://santux.itch.io/pugvania',
  },
  {
    title: 'Gamedle-UV',
    description: 'Aplicación móvil desarrollada para Android en Kotlin, cuyo objetivo es permitir a los usuarios adivinar videojuegos a partir de imágenes de portada que se revelan progresivamente. La aplicación cuenta con dos modos de juego principales: SOLOPLAYER (individual) y MULTIPLAYER (multijugador competitivo de dos usuarios).',
    tags: ['Kotlin', 'Firebase'],
    link: 'https://github.com/SantUx0521/Gamedle-UV',
  },
]

function ProjectCard({ p }) {
  const ref = useReveal()

  // Efecto de brillo que sigue al mouse
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <a ref={ref} href={p.link} className="card reveal" onMouseMove={onMove}>
      <h3 className="display">{p.title}</h3>
      <p>{p.description}</p>
      <div className="tags">
        {p.tags.map((t) => <span key={t}>{t}</span>)}
      </div>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="proyectos">
      <h2 className="section-title">Proyectos</h2>
      <ScrollProgressDivider />
      <div className="grid">
        {projects.map((p) => <ProjectCard key={p.title} p={p} />)}
      </div>
    </section>
  )
}
