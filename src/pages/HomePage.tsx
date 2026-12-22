import { Link } from 'react-router-dom'
import { siteConfig } from '../data/site'
import { getFeaturedProjects, TRACKS } from '../data/projects'

export default function HomePage() {
  return (
    <>
      <h1>{siteConfig.name}</h1>
      <div className='roles'>
        <button className='role-button'> 
          {siteConfig.firstRole} 
        </button>
        
        <button className='role-button'> 
          {siteConfig.secondRole} 
        </button>
        
        <button className='role-button'> 
          {siteConfig.thirdRole} 
        </button>
      </div>
      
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

    </>
  )
}
