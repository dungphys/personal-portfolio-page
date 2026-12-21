import { Link } from 'react-router-dom'
import { getProjectsByTrack, getTrack, type Track } from '../data/projects.ts'


function TrackPage({ track }: { track: Track }) {
    const meta = getTrack(track);
    const items = getProjectsByTrack(track)

    return (
        <main>
            <p>{meta.shortLabel}</p>
            <h1>{meta.label}</h1>
            <p>{meta.blurb}</p>
            <ul>
                {items.map((project) => (
                <li key={project.slug}>
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                    <p>{project.summary}</p>
                </li>
            ))}
            </ul>
        </main>
    )
}
export default TrackPage