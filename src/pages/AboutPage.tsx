import { siteConfig } from '../data/site'

function AboutPage() {
  return (
    <article className='about-page'>
      <p className='eyebrow'>About</p>
      <h1 className='about-title'>A few words about me</h1>

      <div className='about-prose'>
        <p>
          Hi, I&apos;m {siteConfig.name}. I work across {siteConfig.firstRole},{' '}
          {siteConfig.secondRole} and {siteConfig.thirdRole}, with a background in
          physics (particle and statistical physics). Before, I mainly enjoyed open scientific problems. Now, I enjoy every question that starts out open and end up clear, whether
          that means building an application, evaluating a model, or fitting an
          emulator to a physics simulation.
        </p>

        <p>
          This site gathers my works into three tracks.
          Outside of work I keep a Favorites Corner of books, places, foods and
          rituals that fill the time off the clock.
        </p>

        <p>
          I&apos;m currently based in {siteConfig.location} and open to projects and
          conversations. You can reach me via email or LinkedIn.
        </p>

        <p className='about-contact'>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
      </div>
    </article>
  )
}

export default AboutPage
