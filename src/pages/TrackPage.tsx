import { ArrowUpRightIcon } from 'lucide-react'
import { getProjectsByTrack, getTrack, type Track } from '../data/projects'

function TrackPage({ track }: { track: Track }) {
    const meta = getTrack(track)
    const items = getProjectsByTrack(track)
    const countLabel = `${items.length} ${items.length === 1 ? 'project' : 'projects'}`

    return (
        <>
            <header className='track-hero'>
                <p className='eyebrow'>
                    {meta.shortLabel} — {countLabel}
                </p>
                <h1 className='track-title'>{meta.label}</h1>
                <p className='track-blurb'>{meta.blurb}</p>
            </header>

            <section className='track-projects' aria-label={`${meta.label} projects`}>
                <ul className='project-grid'>
                    {items.map((project, index) => {
                        const primaryLink = project.links[0]

                        return (
                        <li key={project.slug} className='project-item'>
                            <a
                                href={primaryLink?.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='project-card'
                            >
                                <div className='project-card-top'>
                                    <span className='project-card-num'>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className='project-card-meta'>
                                        {project.status === 'in-progress' && (
                                            <span className='project-card-status'>In progress</span>
                                        )}
                                        <span>{project.year}</span>
                                    </span>
                                </div>

                                <h2 className='project-card-title'>{project.title}</h2>
                                <p className='project-card-summary'>{project.summary}</p>

                                <ul className='project-card-stack' aria-label='Stack'>
                                    {project.stack.map((tech) => (
                                        <li key={tech}>{tech}</li>
                                    ))}
                                </ul>

                                <div className='project-card-foot'>
                                    <span className='project-card-context'>{project.context}</span>
                                    <span className='project-card-cta'>
                                        {primaryLink ? `Open ${primaryLink.label.toLowerCase()}` : 'No link yet'}
                                        <ArrowUpRightIcon aria-hidden='true' />
                                    </span>
                                </div>
                            </a>
                        </li>
                        )
                    })}
                </ul>
            </section>
        </>
    )
}

export default TrackPage