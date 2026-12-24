import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { ArrowUpRightIcon, MapPin } from 'lucide-react';
import { TRACKS, getProjectsByTrack } from '../data/projects';
import FieldBook from '../components/FieldBook.tsx';

const roles = [siteConfig.firstRole, siteConfig.secondRole, siteConfig.thirdRole];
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
        <p className='eyebrow'>{eyebrow}</p>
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

        <FieldBook />
      </section>
      
      <section className='section' id='tracks' aria-label='Tracks'>
        <SectionHead
          eyebrow='03 Tracks'
          title='Three frameworks, one way of working'
          meta = {`Developing solutions for specified or diagnosed problems`}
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