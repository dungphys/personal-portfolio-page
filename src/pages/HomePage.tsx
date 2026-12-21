import { Link } from 'react-router-dom'
import { siteConfig } from '../data/site'
import { getFeaturedProjects, TRACKS } from '../data/projects'

export default function HomePage() {
  return (
    <main>
      <h1>{siteConfig.name}</h1>
      <p>{siteConfig.role}</p>

      <h2>Tracks</h2>
      <ul>
        {TRACKS.map((track) => (
          <li key={track.id}>
            <Link to={track.path}>{track.label}</Link>
          </li>
        ))}
      </ul>

      <h2>Featured work</h2>
      <ul>
        {getFeaturedProjects().map((project) => (
          <li key={project.slug}>
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
          </li>
        ))}
      </ul>

      <p>
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </p>
    </main>
  )
}