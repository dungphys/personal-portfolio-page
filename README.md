# Anh Dung Le — Portfolio

My personal portfolio is a static application built using React + Vite + Typescript to showcase my works up-to-date.
All content lives in typed data files under `src/data/`, so text can be updated without touching components.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home | 
| `/swe` | Software Engineering | 
| `/ds-ml` | Data Science & Machine Learning | 
| `/phys` | Physics | 
| `/fav-corner` | Favorites Corner | 
| `/about` | About | 
| `*` | Not Found | 

Project cards open external links (repository or DOI) in a new tab.

## Tech stack

- React 19
- TypeScript
- Vite 8
- React Router 7
- Plain CSS with custom properties (`src/styles/`)
- Oxlint

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Vite starts a local dev server at `http://localhost:5173/`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check with `tsc -b` and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint |

## Project structure

```text
src/
├── App.tsx                 # Routes
├── main.tsx                # Entry point, fonts, BrowserRouter
├── index.css               # Imports all stylesheets
├── components/
│   ├── Layout.tsx          # Shared page shell (header, main, footer)
│   ├── Header.tsx          # Brand, avatar, primary navigation
│   ├── Footer.tsx          # Brand, Explore/Connect links, copyright
│   └── FieldBook.tsx       # Flip-book experience/education card
├── data/
│   ├── site.ts             # Name, roles, email, location, availability, nav, socials
│   ├── projects.ts         # Tracks and projects (external links live here)
│   ├── cv.ts               # Flip-book experience and education entries
│   └── favorites.ts        # Favorites Corner categories and cards
├── pages/
│   ├── HomePage.tsx
│   ├── TrackPage.tsx       # Shared template for /swe, /ds-ml, /phys
│   ├── FavoritePage.tsx
│   ├── AboutPage.tsx
│   └── NotFoundPage.tsx
└── styles/
    ├── root.css            # Design tokens (colors, shadows, easing, radii)
    ├── base.css            # Reset and base typography
    ├── layout.css          # Header, footer, page shell
    ├── home.css            # Hero, flip book, sections, track cards
    ├── tracks.css          # Track hero and project cards
    ├── favorites.css       # Favorites Corner
    └── about.css           # About page prose
```

## Editing content

- **Name, role, email, location, socials, navigation:** `src/data/site.ts`
- **Tracks and projects:** `src/data/projects.ts`
- **Experience and education (flip book):** `src/data/cv.ts`
- **Favorites Corner:** `src/data/favorites.ts` — `note` fields may contain HTML links (rendered with `dangerouslySetInnerHTML`)
- **Styling:** CSS custom properties in `src/styles/*.css`

## Deployment

The build output in `dist/` is fully static. No server or Docker is required.

Because the app uses `BrowserRouter`, the host must rewrite unknown paths to `index.html` so direct visits or refreshes on routes like `/about` or `/swe` work.

### Netlify

1. Add a SPA redirect file at `public/_redirects`:

   ```txt
   /* /index.html 200
   ```

2. Push the repository to GitHub.
3. In Netlify, choose **Add new site → Import an existing project** and select this repository.
4. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Deploy. Every push to `main` redeploys automatically.

To verify locally before deploying:

```bash
npm run build
npm run preview
```

### Other static hosts

- **Vercel:** import the repo (Vite preset), build `npm run build`, output `dist`, and add a rewrite from `/(.*)` to `/index.html`.
- **Cloudflare Pages:** build `npm run build`, output `dist`; the same `public/_redirects` file works.

## License

Personal portfolio. Content and design © Anh Dung Le. No license is granted for reuse of the written content or design.
