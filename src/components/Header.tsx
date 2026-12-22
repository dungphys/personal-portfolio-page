import { Link, NavLink } from 'react-router-dom'
import { primaryNav, siteConfig } from '../data/site.ts'

function Header() {
    return (
        <header className='site-header'>
            <div className='site-header-inner'>
                <Link to='/' className='brand' aria-label={`${siteConfig.name} - home`}>
                    <span className='brand-mark' aria-hidden="true">
                        ADL &nbsp;
                    </span>               
                    <span className='brand-name'>
                        {siteConfig.name}
                    </span>
                </Link>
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