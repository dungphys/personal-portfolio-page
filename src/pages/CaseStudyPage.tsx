import { Link, useParams } from 'react-router-dom'
import { getNextProject, getProjectBySlug, getTrack } from '../data/projects'
import NotFoundPage from './NotFoundPage'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined
  if (!project) return <NotFoundPage />
  const track = getTrack(project.track)

  const next = getNextProject(project.slug)

  return (
    <main>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link to={track.path}>{track.shortLabel}</Link>
      </nav>
      <h1>{project.title}</h1>
      <p>{project.subtitle}</p>

      <dl>
        {project.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      {project.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
          {section.bullets && (
            <ul>
              {section.bullets.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <h2>What stays with me</h2>
      <ul>
        {project.takeaways.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      {next && (
        <Link to={`/projects/${next.slug}`}>Next: {next.title}</Link>
      )}
    </main>
  )
}