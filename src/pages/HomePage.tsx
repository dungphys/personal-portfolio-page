import { Link } from 'react-router-dom'
import { siteConfig } from '../data/site'
import { ArrowDownSquareIcon, ArrowUpRightSquareIcon, MapPin } from 'lucide-react';
import { getFeaturedProjects, TRACKS } from '../data/projects'

const roles = [siteConfig.firstRole, siteConfig.secondRole, siteConfig.thirdRole];
const initials = siteConfig.name.split(' ').map((part)=>part[0]).join("");
const lastName = siteConfig.lastName;
const availabilityShort =
  siteConfig.availability.split(' - ').at(-1) ?? siteConfig.availability


function HomePage() {
  return (
    <>
      <section className='body-head' aria-labelledby='my-title'>
        <div>
          <p className='eyebrow'>
            <span className='eyebrow-spacing' aria-hidden='true' />
            Portfolio &bull; 2026
          </p>
          <h1 id='my-title' className='my-title'>
            <span> {siteConfig.firstName} </span>
            <span className='my-title-last'>
              {lastName}
              <span className='my-title-dot'>.</span>
            </span>
          </h1>
          <p className='my-lede'>{siteConfig.description}</p>
          <div className='my-roles'>
            {roles.map((role)=> (
              <span className='role-chip' key={role}>
                {role}
              </span>
            ))}
          </div>
          <div className='actions'>
            <a href='#featured' className='button button--primary'>
              Explore selected work
              <ArrowDownSquareIcon aria-hidden='true' />
            </a>
            <a href={`mailto:${siteConfig.email}`} className='button button--ghost'>
              Get in touch
              <ArrowUpRightSquareIcon aria-hidden='true' />
            </a>
          </div>

          <div className='my-meta'>
            <span>
              <MapPin aria-hidden='true' />
              {siteConfig.location}
            </span>
            <span className='my-status'>
              <span className='status-dot' aria-hidden='true' />
              {availabilityShort}
            </span>
          </div>
        </div>

        <aside className='my-card' aria-label='At a glance'>
          <div className='my-card-head'>
            <span>Field notes</span>
            <span>Nº 01</span>
          </div>

          <div className='my-monogram' aria-hidden='true'>
            {initials}
          </div>

          <div className='my-card-body'>
            <p className='my-card-kicker'>Focus areas</p>
            <ul>
              {TRACKS.map((track, index) => (
                <li key={track.id}>
                  <span>{track.shortLabel}</span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className='my-card-foot'>
            <span>{siteConfig.location}</span>
            <span>Software · Data · Physics</span>
          </div>
        </aside>
      </section>
      
      {/* Temporary preview — replaced in Steps 5 and 6 */}
      <section className='home-preview' id='tracks' aria-label='Tracks preview'>
        <h2>Tracks</h2>
        <ul>
          {TRACKS.map((track) => (
            <li key={track.id}>
              <Link to={track.path}>{track.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className='home-preview' id='featured' aria-label='Featured work preview'>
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
      </section>

    </>
  )
}
export default HomePage