import { Route, Routes } from 'react-router-dom'
import TrackPage from "./pages/TrackPage.tsx"
import HomePage from './pages/HomePage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import CaseStudyPage from "./pages/CaseStudyPage.tsx"
import AboutPage from "./pages/AboutPage.tsx"

function App() {
  /** */
  return (
    /** <main>
        <span style={{fontFamily: "var(--font-mono)", letterSpacing:"0.01em", textTransform:"uppercase"}}> 
          Demo Text 
        </span>
        <h1>
          <em style={{color: "var(--coral-ink)", fontStyle: "italic"}}> {siteConfig.name} </em>
        </h1>
        <p>
            {siteConfig.role}
        </p>
        <button style={{backgroundColor:"var(--ink)", color:"var(--paper-raised)", borderRadius:"var(--radius-pill)"}}>
          My Button
        </button>
      </main> */
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/swe" element={<TrackPage track="swe" />} />
      <Route path="/ds-ml" element={<TrackPage track="ds-ml" />} />
      <Route path="/phys" element={<TrackPage track="physics" />} />
      <Route path="/projects/:slug" element={<CaseStudyPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
