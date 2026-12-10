import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AboutPage } from './pages/AboutPage'
import { GamePage } from './pages/GamePage'
import { HomePage } from './pages/HomePage'
import { MapPage } from './pages/MapPage'

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tro-choi" element={<GamePage />} />
        <Route path="/ve-chung-toi" element={<AboutPage />} />
        <Route path="/ban-do" element={<MapPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default App
