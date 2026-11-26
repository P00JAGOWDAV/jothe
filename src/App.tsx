import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.tsx'
import { DialPage } from './pages/DialPage.tsx'
import { PlaceholderPage } from './pages/PlaceholderPage.tsx'
import { SpeakPage } from './pages/SpeakPage.tsx'

/** Maps every route inside the shared page layout. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DialPage />} />
        <Route path="/speak" element={<SpeakPage />} />
        <Route path="/write" element={<PlaceholderPage titleKey="pageWrite" />} />
        <Route path="/board" element={<PlaceholderPage titleKey="pageBoard" />} />
        <Route path="/impact" element={<PlaceholderPage titleKey="pageImpact" />} />
        <Route path="/about" element={<PlaceholderPage titleKey="pageAbout" />} />
      </Route>
    </Routes>
  )
}
