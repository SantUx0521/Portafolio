import useReveal from '../hooks/useReveal'
import ScrollProgressDivider from './ScrollProgressDivider'

const skillGroups = [
  {
    title: 'Lenguajes',
    items: ['Python', 'Java', 'JavaScript', 'Kotlin', 'C#'],
  },
  {
    title: 'Desarrollo',
    items: ['Django', 'React', 'Android (Kotlin)', 'Unity', 'HTML', 'CSS', 'API REST', 'FastAPI'],
  },
  {
    title: 'Bases de datos',
    items: ['PostgreSQL', 'SQLite', 'MongoDB'],
  },
  {
    title: 'Herramientas',
    items: ['Git', 'GitHub', 'Jira', 'Trello'],
  },
  {
    title: 'Metodologías y arquitectura',
    items: ['Scrum', 'Kanban', 'MVC', 'MVP', 'MVVM'],
  },
]

export default function About() {
  const ref = useReveal()
  return (
    <section id="sobre-mi">
      <div ref={ref} className="reveal">
        <h2 className="section-title">Sobre mí</h2>
        <ScrollProgressDivider />
        <p style={{ maxWidth: 650, color: 'var(--text-dim)' }}>
          Estudiante de octavo semestre de Ingeniería de Sistemas en la Universidad del Valle, con experiencia académica en desarrollo de aplicaciones web y móviles, integración de servicios mediante API REST, gestión de bases de datos y optimización de software. He participado en proyectos multidisciplinarios asumiendo responsabilidades de liderazgo, desarrollo e implementación de funcionalidades.
        </p>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3 className="skill-group-title">{group.title}</h3>
              <ul className="skills">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
