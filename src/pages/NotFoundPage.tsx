import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>That address does not match a project or page.</p>
      <Link to="/">Back home</Link>
    </main>
  )
}