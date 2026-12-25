import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.tsx'
import TrackPage from "./pages/TrackPage.tsx"
import HomePage from './pages/HomePage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import CaseStudyPage from "./pages/CaseStudyPage.tsx"
import FavoritePage from "./pages/FavoritePage.tsx"
import AboutPage from "./pages/AboutPage.tsx"


function App() {
  /** */
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/swe" element={<TrackPage track="swe" />} />
        <Route path="/ds-ml" element={<TrackPage track="ds-ml" />} />
        <Route path="/phys" element={<TrackPage track="physics" />} />
        <Route path="/projects/:slug" element={<CaseStudyPage />} />
        <Route path="/fav-corner" element={<FavoritePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
        </Route>
    </Routes>
  )
}

export default App
