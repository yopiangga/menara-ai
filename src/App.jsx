import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Upload from './pages/Upload.jsx'
import Review from './pages/Review.jsx'
import Towers from './pages/Towers.jsx'
import Reports from './pages/Reports.jsx'
import SettingsPage from './pages/Settings.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/review" element={<Review />} />
        <Route path="/menara" element={<Towers />} />
        <Route path="/laporan" element={<Reports />} />
        <Route path="/pengaturan" element={<SettingsPage />} />
      </Routes>
    </Layout>
  )
}
