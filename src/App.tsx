import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.tsx'
import { BoardPage } from './pages/BoardPage.tsx'
import { DialPage } from './pages/DialPage.tsx'
import { PlaceholderPage } from './pages/PlaceholderPage.tsx'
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
        <Route path="/impact" element={<PlaceholderPage titleKey="pageImpact" />} />
        <Route path="/about" element={<PlaceholderPage titleKey="pageAbout" />} />
      </Route>
    </Routes>
  )
}
