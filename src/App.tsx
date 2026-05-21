import { HashRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard'
import Widget from './pages/Widget'

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('widgetTheme') || 'sakura')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleStorage = () => {
      setTheme(localStorage.getItem('widgetTheme') || 'sakura')
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/widget" element={<Widget />} />
      </Routes>
    </HashRouter>
  )
}

export default App
