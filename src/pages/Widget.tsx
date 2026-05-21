import { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw, GripHorizontal, X, LayoutTemplate } from 'lucide-react'

type WidgetSize = 'sm' | 'md' | 'lg'

export default function Widget() {
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isActive, setIsActive] = useState(false)
  const [isBreak, setIsBreak] = useState(false)
  const [widgetSize, setWidgetSize] = useState<WidgetSize>('md')
  const [showSizes, setShowSizes] = useState(false)

  useEffect(() => {
    let interval: number | undefined
    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsActive(false)
      // Switch mode
      if (!isBreak) {
        setIsBreak(true)
        setTimeLeft(5 * 60)
      } else {
        setIsBreak(false)
        setTimeLeft(25 * 60)
      }
    }
    return () => clearInterval(interval)
  }, [isActive, timeLeft, isBreak])

  const toggleTimer = () => setIsActive(!isActive)
  const resetTimer = () => {
    setIsActive(false)
    setTimeLeft(isBreak ? 5 * 60 : 25 * 60)
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const closeWidget = () => {
    window.ipcRenderer.send('close-widget')
  }

  const handleResize = (size: WidgetSize) => {
    setWidgetSize(size)
    setShowSizes(false)
    if (size === 'sm') {
      window.ipcRenderer.send('resize-widget', 220, 300)
    } else if (size === 'md') {
      window.ipcRenderer.send('resize-widget', 300, 400)
    } else if (size === 'lg') {
      window.ipcRenderer.send('resize-widget', 400, 500)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-2">
      {/* Widget Container */}
      <div className="bg-card shadow-2xl rounded-3xl border border-border flex flex-col items-center w-full h-full overflow-hidden relative">
        
        {/* Top Drag Handle Bar */}
        <div className="w-full bg-brand-100/50 flex items-center justify-between p-2 drag-region">
          <div className="relative no-drag-region">
            <button 
              onClick={() => setShowSizes(!showSizes)}
              className="text-brand-500 hover:text-brand-700 hover:bg-brand-200/50 p-1 rounded-full transition-colors"
              title="Resize Widget"
            >
              <LayoutTemplate size={16} />
            </button>
            {showSizes && (
              <div className="absolute top-full left-0 mt-1 bg-background border border-border shadow-lg rounded-xl flex flex-col overflow-hidden z-10">
                <button onClick={() => handleResize('sm')} className={`px-4 py-2 text-sm hover:bg-muted ${widgetSize === 'sm' ? 'bg-primary/10 text-primary font-bold' : ''}`}>Small</button>
                <button onClick={() => handleResize('md')} className={`px-4 py-2 text-sm hover:bg-muted ${widgetSize === 'md' ? 'bg-primary/10 text-primary font-bold' : ''}`}>Medium</button>
                <button onClick={() => handleResize('lg')} className={`px-4 py-2 text-sm hover:bg-muted ${widgetSize === 'lg' ? 'bg-primary/10 text-primary font-bold' : ''}`}>Large</button>
              </div>
            )}
          </div>
          <div className="text-brand-400 opacity-80 hover:opacity-100 transition-opacity">
            <GripHorizontal size={20} />
          </div>
          <button 
            onClick={closeWidget}
            className="text-brand-500 hover:text-brand-700 hover:bg-brand-200/50 p-1 rounded-full transition-colors no-drag-region"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content area */}
        <div className={`flex flex-col items-center justify-center flex-1 w-full no-drag-region ${widgetSize === 'sm' ? 'p-4 gap-4' : 'p-8 gap-6'}`}>
          <h1 className={`${widgetSize === 'sm' ? 'text-lg' : widgetSize === 'lg' ? 'text-3xl' : 'text-2xl'} font-bold text-primary`}>
            {isBreak ? 'Break Time!' : 'Focus Mode'}
          </h1>
          
          <div className={`relative flex items-center justify-center rounded-full border-4 border-secondary bg-background shadow-inner
            ${widgetSize === 'sm' ? 'w-32 h-32' : widgetSize === 'lg' ? 'w-64 h-64 border-8' : 'w-48 h-48'}
          `}>
            <div className={`${widgetSize === 'sm' ? 'text-3xl' : widgetSize === 'lg' ? 'text-6xl' : 'text-5xl'} font-bold text-foreground`}>
              {formatTime(timeLeft)}
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={toggleTimer}
              className={`${widgetSize === 'sm' ? 'p-3' : widgetSize === 'lg' ? 'p-6' : 'p-4'} rounded-full bg-primary text-primary-foreground hover:bg-brand-600 transition shadow-lg hover:-translate-y-1 active:translate-y-0`}
            >
              {isActive ? <Pause size={widgetSize === 'sm' ? 20 : widgetSize === 'lg' ? 32 : 24} /> : <Play size={widgetSize === 'sm' ? 20 : widgetSize === 'lg' ? 32 : 24} />}
            </button>
            <button 
              onClick={resetTimer}
              className={`${widgetSize === 'sm' ? 'p-3' : widgetSize === 'lg' ? 'p-6' : 'p-4'} rounded-full bg-secondary text-secondary-foreground hover:bg-brand-200 transition shadow-md hover:-translate-y-1 active:translate-y-0`}
            >
              <RotateCcw size={widgetSize === 'sm' ? 20 : widgetSize === 'lg' ? 32 : 24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
