import { BookOpen, Coffee } from 'lucide-react'
import { favorites } from '../data/favorites'

/** One icon per category id; both categories share the same card layout. */
const categoryIcons = {
    desk: BookOpen,
    'off-clock': Coffee,
} as const

function FavoritesPage() {
    return (
        <>
            <header className='fav-hero'>
                <p className='eyebrow'>Favorites Corner</p>
                <h1 className='fav-title'>Beyond my résumé</h1>
                <p className='fav-blurb'>
                    What I've read, where I've wandered, what I've tasted.
                </p>
            </header>

            <div className='favorites-list'>
                {favorites.map((category) => {
                    const Icon = categoryIcons[category.id]
                    const headingId = `favorites-${category.id}`

                    return (
                        <section
                            key={category.id}
                            className={`favorites-category favorites-category--${category.id}`}
                            aria-labelledby={headingId}
                        >
                            <header className='favorites-category-head'>
                                <div className='favorites-category-heading'>
                                    <p className='eyebrow favorites-category-eyebrow'>
                                        <Icon aria-hidden='true' />
                                        {category.eyebrow}
                                    </p>
                                    <h2 id={headingId} className='favorites-category-title'>
                                        {category.title}
                                    </h2>
                                </div>
                                <p className='favorites-category-blurb'>{category.blurb}</p>
                            </header>

                            <ul className='favorite-grid'>
                                {category.items.map((item) => (
                                    <li key={item.id} className='favorite-item'>
                                        <article className='favorite-card'>
                                            <div className='favorite-card-top'>
                                                <span className='favorite-card-tag'>{item.tag}</span>
                                                <span className='favorite-card-dot' aria-hidden='true' />
                                            </div>
                                            <h3 className='favorite-card-name'>{item.name}</h3>
                                            <p className='favorite-card-meta'>{item.meta}</p>
                                            <p className='favorite-card-note' dangerouslySetInnerHTML={{ __html: item.note }}/>
                                        </article>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )
                })}
            </div>
        </>
    )
}

export default FavoritesPage
