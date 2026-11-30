import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BottomNavigation from './components/layout/BottomNavigation'
import Home from './pages/Home'
import Statistics from './pages/Statistics'
import Support from './pages/Support'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <div className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/estatisticas" element={<Statistics />} />
            <Route path="/apoiar" element={<Support />} />
          </Routes>
        </div>

        <BottomNavigation />
      </div>
    </BrowserRouter>
  )
}
