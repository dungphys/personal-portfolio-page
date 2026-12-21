import { siteConfig } from '../data/site'

export default function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <p>{siteConfig.description}</p>
      <p>{siteConfig.location}</p>
    </main>
  )
}