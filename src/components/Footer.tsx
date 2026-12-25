import { Link } from 'react-router-dom'
import { ArrowUpRightSquareIcon, Mail } from 'lucide-react';
import { primaryNav, siteConfig } from '../data/site.ts'

const year = new Date().getFullYear();

function Footer() {
    return (
        <footer className='site-footer'>
            <div className='site-footer-inner'>
                <div className='site-footer-top'>
                    <div className='site-footer-brand'>
                        <p className='site-footer-name'> 
                            {siteConfig.name} 
                        </p>
                        <p className='site-footer-role'>
                            {siteConfig.firstRole} &bull; {siteConfig.secondRole} &bull;  {siteConfig.thirdRole}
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
                            <p className='site-footer-heading'> Connect </p>
                            <ul>
                                {siteConfig.socials.map((social) => (
                                    <li key={social.label}>
                                        <a href={social.url} target='_blank' rel='noreferrer'>
                                        {social.label}
                                        <ArrowUpRightSquareIcon aria-hidden='true' />
                                        </a>
                                    </li>
                                ))}
                                <li>
                                    <a href={`mailto:${siteConfig.email}`}>
                                    Email
                                    <Mail aria-hidden='true' />
                                    </a>
        </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className='site-footer-bottom'>
                    <p>&copy; {year} · {siteConfig.location}</p>
                </div>
            </div>
        </footer>
    )
}
export default Footer