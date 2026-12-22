import { Link } from 'react-router-dom'
import { ArrowUpRightSquareIcon } from 'lucide-react';
import { primaryNav, siteConfig } from '../data/site.ts'

function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className='site-footer'>
            <div className='site-footer-inner'>
                <div className='site-footer-top'>
                    <div className='site-footer-brand'>
                        <p className='site-footer-name'> 
                            {siteConfig.name} <span></span> 
                        </p>
                        <p className='site-footer-role'>
                            {siteConfig.firstRole} - {siteConfig.secondRole} - {siteConfig.thirdRole}
                        </p>
                        <p className='site-footer-note'>{siteConfig.availability}</p>
                    </div>

                    <div className='site-footer-links'>
                        <div>
                            <p className='site-footer-heading'>Explore</p>
                            <ul>
                                {primaryNav.map((item) => (
                                    <li key={item.to}>
                                    <Link to={item.to}>{item.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <p className='site-footer-heading'>Social</p>
                            <ul>
                                {siteConfig.socials.map((social) => (
                                    <li key={social.label}>
                                        <a href={social.url} target='_blank' rel='noreferrer'>
                                        {social.label}
                                        <ArrowUpRightSquareIcon aria-hidden='true' />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className='site-footer-bottom'>
                    <p>&copy; {year} {siteConfig.name} · {siteConfig.location}</p>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </div>
            </div>
        </footer>
    )
}
export default Footer