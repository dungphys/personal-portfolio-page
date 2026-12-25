/**
 * Favorites Corner content.
 *
 * Two categories, same item shape:
 * - desk: books (name = title, meta = author, tag = genre)
 * - off-clock: places / foods / rituals (name = the thing, meta = where, tag = kind)
 *
 * NOTE: entries below are editable placeholders — replace them with your own.
 */

export type FavoriteCategoryId = 'desk' | 'off-clock'

export interface FavoriteItem {
    /** Stable, unique id used as the React key */
    id: string
    /** Card headline: a book title, a place, a dish, or a ritual */
    name: string
    /** Small second line: author, location, or context */
    meta: string
    /** Small pill in the card corner: genre for books, Place / Food / Ritual for off-clock */
    tag: string
    /** One or two lines on why it is a favourite */
    note: string
}

export interface FavoriteCategory {
    id: FavoriteCategoryId
    eyebrow: string
    title: string
    blurb: string
    items: FavoriteItem[]
}

export const favorites: FavoriteCategory[] = [
    {
        id: 'desk',
        eyebrow: 'On my desk',
        title: 'Books',
        blurb: 'Book worth keeping and worth passing on, personally',
        items: [
            {
                id: 'software-architecture',
                name: 'Fundamentals of Software Architecture: an Engineering Approach',
                meta: 'Mark Richards & Neal Ford',
                tag: 'System design',
                note: 'A great book for entry-level developers like me, and honestly for every developer. It explains things with diagrams, the way an engineer actually thinks.',
            },
            {
                id: 'plato',
                name: 'Plato and a Platypus Walk Into a Bar',
                meta: 'Thomas Cathcart & Daniel Klein',
                tag: 'Philosophy',
                note: 'For philosophy lovers who don\'t wanna fry the brains on heavy classics like Kant\'s Three Critiques. I learned metaphysics, logic, existentialism and more through jokes and dialogue. Its dialogue style reminds me of Greek dialogue, the Buddhist suttas, and the Confucian dialogues.',
            },
            {
                id: 'profiler',
                name: 'Profiler',
                meta: 'Mi Lei',
                tag: 'Novel',
                note: 'I read this novel (and also other novels in the same series Fang Mu of Mi Lei) in Vietnamese version. Dramatic and chilling, it drew me into the story from which I could not pull away. For me, it\'s the number-one criminal-psychology novel. Online resource (in Vietnamese): <a href="https://thuviensach.vn/img/pdf/14539-de-thi-dam-mau-thuviensach.vn.pdf?v=9933" target="_blank" rel="noopener noreferrer"> e-book</a>',
            },
            {
                id: 'poets',
                name: 'Thi Nhân Việt Nam (Vietnamese Poets)',
                meta: 'Hoai Thanh & Hoai Chan',
                tag: 'Literary Criticism',
                note: 'What makes `Thi Nhân Việt Nam` so special is that it feels like reading notes from a true poetry lover rather than a stiff academic critic. the book shows how fresh inspiration from Western (mostly French) literature shook up traditional, classical Vietnamese poetry. It\’s a vivid snapshot of a whole generation finding their personal voice (cái tôi) and breathing new emotion into the Vietnamese language. Online resource: <a href="https://thhuuhoa.thuvien.edu.vn/tai-lieu/sach-dien-tu/thi-nhan-viet-nam-211043" target="_blank" rel="noopener noreferrer">e-book</a>',
            },
            {
                id: 'deep-learning',
                name: 'Deep learning',
                meta: 'Ian Goodfellow, Yoshua Bengio & Aaron Courville',
                tag: 'machine learning and AI',
                note: 'A well-known book in machine learning and AI, I believe. Written by big names in the field. I think I don\'t need to say more about this book. Online resource: <a href="https://www.deeplearningbook.org/" target="_blank" rel="noopener noreferrer">deeplearningbook.org</a>',
            },
            {
                id: 'emperor-new-mind',
                name: 'The Emperor\'s New Mind: Concerning Computers, Minds, and the Laws of Physics',
                meta: 'Roger Penrose',
                tag: 'Science',
                note: 'Written by one of the greatest minds of this era, mathematical physicist and Nobel laureate Roger Penrose. He argued that human consciousness isn\'t purely algorithmic and can\'t be replicated by classical computers. It is, therefore, against "Strong AI", which is the idea that a computer running the right algorithm can truly think, understand, or be conscious.',
            },
        ],
    },
    {
        id: 'off-clock',
        eyebrow: 'Off the clock',
        title: 'Places, foods, and rituals',
        blurb: 'Rest and reset',
        items: [
            {
                id: 'lake-walk',
                name: 'Long walk around Jyväsjärvi',
                meta: 'Finland · Jyväskylä · Memory',
                tag: 'place',
                note: 'During my last few months at my previous job in Jyväskylä, I spent my after-work time walking the long path around Lake Jyväsjärvi, from the office to home. Those walks cleared my head and let me enjoy the nature around the lake.',
            },
            {
                id: 'rovaniemi',
                name: 'Rovaniemi - Santa Claus Village',
                meta: 'Finland · Rovaniemi/Lapland · Winter · Memory',
                tag: 'place',
                note: 'Came there in Dec 2024. Freezing cold and busy with people, but the snow covered everything and made it beautiful. A great day playing with my family, and we got a nice photo with Santa.',
            },
            {
                id:'snow-walk',
                name: 'Walking on the snow',
                meta: 'Winter',
                tag: 'ritual',
                note: 'A daily walk on the snow during winter, when everything is covered in white. No rush, no headphones, just the crunch underfoot. My most personal time in winter.',
            },
            {
                id:'pea-soup',
                name: 'Finnish pea soup - Hernekeitto',
                meta: 'Finland ',
                tag: 'food',
                note: 'A personal interest in Finnish pea soup (hernekeitto). A dish of soup with rye bread, mustard and a pancake. Especially suitable for Finnish winter.',
            },
            {
                id:'baguette',
                name: 'French baguette',
                meta: 'France',
                tag: 'food',
                note: 'I especially like it. I usually bought it for the breakfast, and even for other times of the day, when I was in France. J\'adore!',
            },
            {
                id:'escargots',
                name: 'Escargots de Bourgogne',
                meta: 'France',
                tag: 'food',
                note: 'A great French dish for Christmas party. It’s an amazing mix of rich melted butter, warm garlic, fresh parsley, and the mild, delicate taste of the snails (escargots) ',
            },
            {
                id:'bun-bo',
                name: 'Bún bò Huế ',
                meta: 'Vietnam',
                tag: 'food',
                note: 'It is "Bún", not "Pho". A super flavorful combo of spicy chili oil, fragrant lemongrass, deep umami from fermented shrimp paste, and rich, savory beef broth. Also remember that "bún bò" is different from "bò bún".',
            },
        ],
    },
]