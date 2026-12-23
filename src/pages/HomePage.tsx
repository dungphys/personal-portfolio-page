import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { ArrowDownSquareIcon, ArrowUpRightIcon, ArrowUpRightSquareIcon, MapPin } from 'lucide-react';
import { TRACKS, getProjectsByTrack } from '../data/projects';

const roles = [siteConfig.firstRole, siteConfig.secondRole, siteConfig.thirdRole];
const initials = siteConfig.name.split(' ').map((part)=>part[0]).join("");
const lastName = siteConfig.lastName;
const availabilityShort =
  siteConfig.availability.split(' - ').at(-1) ?? siteConfig.availability;

function SectionHead(
  {eyebrow, title, meta}: {
    eyebrow: string,
    title: ReactNode,
    meta: string,
  }
) {
  return (
    <div className='section-head'>
      <div className='section-head-head'>
        <p className='section-eyebrow'>{eyebrow}</p>
        <h2 className='section-head-title'>{title}</h2>
      </div>
      <span className='section-head-meta'>{meta}</span>
    </div>
  )
}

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
      
      <section className='sections' id='tracks' aria-label='Tracks'>
        <SectionHead
          eyebrow='03 Tracks'
          title={
            <>
              Three lenses, one way of working 
            </>
          }
          meta = {`Finding solutions for figured-out or given problems`}
        />
        <div className='track-grid'>
          {TRACKS.map((track, index) => {
            const count = getProjectsByTrack(track.id).length

            return (
              <Link className='track-card' key={track.id} to={track.path}>
                <span className='track-card-num'>0{index + 1}</span>
                <h3>{track.label}</h3>
                <p>{track.blurb}</p>
                <span className='track-card-meta'>
                  {count} project{count === 1 ? '' : 's'}
                  <ArrowUpRightIcon aria-hidden='true' />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

    </>
  )
}
export default HomePage