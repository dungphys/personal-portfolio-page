import { Link, NavLink } from 'react-router-dom'
import { primaryNav, siteConfig } from '../data/site.ts'

function Header() {
    const img_link = "https://avatars.githubusercontent.com/u/88088283?v=4"
    return (
        <header className='site-header'>
            <div className='site-header-inner'>
                <div className="brand-group">                
                    <a href={img_link} target="_blank" rel="noopener noreferrer" title="Open original image" className='brand-mark'>
                        <img src={img_link} alt="profile photo"/>
                    </a>
                    <Link to='/' className='brand' aria-label={`${siteConfig.name} - home`}>              
                        <span className='brand-text'>
                            <span className='brand-name'>{siteConfig.name}</span>
                            <span className='brand-tagline'>Software · Data · Physics</span>
                        </span>
                    </Link>
                </div>

                <nav className='site-nav' aria-label='Primary'>
                    <ul>
                        {primaryNav.map((item) => 
                            item.to.includes('#') ? (
                                <li key={item.to}>
                                    <Link to={item.to}> {item.label} </Link>
                                </li>
                            ):(
                                <li key={item.to}>
                                    <NavLink to={item.to} end={item.to === '/'}>
                                        {item.label}
                                    </NavLink>
                                </li>
                            ),
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    )
}
export default Header
