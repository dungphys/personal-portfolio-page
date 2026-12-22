import { siteConfig } from '../data/site.ts'

function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className='site-footer'>
            <div className='site-footer-inner'>
                <p className='site-footer-name'> {siteConfig.name} </p>
                <p>{siteConfig.role}</p>
                <a href={`mailto:${siteConfig.email}`}> {siteConfig.email} </a>

                <ul className='site-footer-social'>
                    {siteConfig.socials.map((social) => (
                        <li key={social.label}>
                            <a href={social.url} target='_blank' rel="noreferrer"> {social.label} </a>    
                        </li>
                    ))}
                </ul>
                
                <p className='site-footer-legal'>
                    &copy; {year} {siteConfig.name} - {siteConfig.location}
                </p>
            </div>
        </footer>
    )
}
export default Footer