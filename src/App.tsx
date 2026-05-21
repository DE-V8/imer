import { HashRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard'
import Widget from './pages/Widget'

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('widgetTheme') || 'sakura')

  useEffect(() => {
    const handleStorage = () => {
      setTheme(localStorage.getItem('widgetTheme') || 'sakura')
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return (
    <div data-theme={theme} className="w-full h-screen overflow-hidden bg-transparent">
      <HashRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/widget" element={<Widget />} />
        </Routes>
      </HashRouter>
    </div>
  )
}

export default App
