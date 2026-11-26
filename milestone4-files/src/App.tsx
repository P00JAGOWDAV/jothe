import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.tsx'
import { AboutPage } from './pages/AboutPage.tsx'
import { BoardPage } from './pages/BoardPage.tsx'
import { DialPage } from './pages/DialPage.tsx'
import { ImpactPage } from './pages/ImpactPage.tsx'
import { SpeakPage } from './pages/SpeakPage.tsx'
import { WritePage } from './pages/WritePage.tsx'

/** Maps every route inside the shared page layout. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DialPage />} />
        <Route path="/speak" element={<SpeakPage />} />
        <Route path="/write" element={<WritePage />} />
        <Route path="/board" element={<BoardPage />} />
        <Route path="/impact" element={<ImpactPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>
    </Routes>
  )
}
