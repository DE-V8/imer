import { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw, GripHorizontal, X, LayoutTemplate } from 'lucide-react'

type WidgetSize = 'sm' | 'md' | 'lg'

export default function Widget() {
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isActive, setIsActive] = useState(false)
  const [isBreak, setIsBreak] = useState(false)
  const [widgetSize, setWidgetSize] = useState<WidgetSize>((localStorage.getItem('widgetSize') as WidgetSize) || 'md')
  const [showSizes, setShowSizes] = useState(false)
  const [widgetShape, setWidgetShape] = useState(localStorage.getItem('widgetShape') || 'square')
  const [timerStyle, setTimerStyle] = useState(localStorage.getItem('widgetTimerStyle') || 'circular')

  useEffect(() => {
    const handleStorage = () => {
      setWidgetShape(localStorage.getItem('widgetShape') || 'square')
      setTimerStyle(localStorage.getItem('widgetTimerStyle') || 'circular')
      
      const newSize = (localStorage.getItem('widgetSize') as WidgetSize) || 'md'
      if (newSize !== widgetSize) {
        setWidgetSize(newSize)
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [widgetSize])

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
    const isCircle = widgetShape === 'circle'
    if (size === 'sm') {
      window.ipcRenderer.send('resize-widget', isCircle ? 260 : 220, isCircle ? 260 : 300)
    } else if (size === 'md') {
      window.ipcRenderer.send('resize-widget', isCircle ? 360 : 300, isCircle ? 360 : 400)
    } else if (size === 'lg') {
      window.ipcRenderer.send('resize-widget', isCircle ? 460 : 400, isCircle ? 460 : 500)
    }
  }

  // Update window size when shape or size changes
  useEffect(() => {
    handleResize(widgetSize)
  }, [widgetShape, widgetSize]) // eslint-disable-line react-hooks/exhaustive-deps

  const getTimerFontClass = () => {
    if (timerStyle === 'pixel') return 'font-["Press_Start_2P"] tracking-tighter'
    if (timerStyle === 'digital') return 'font-["Share_Tech_Mono"] tracking-widest'
    return 'font-sans'
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center p-2 overflow-hidden bg-transparent">
      {/* Widget Container */}
      <div className={`bg-card shadow-2xl border border-border flex flex-col items-center justify-center relative group drag-region ${widgetShape === 'circle' ? 'rounded-full aspect-square h-full' : 'rounded-3xl w-full h-full'}`}>
        
        {/* Floating Controls (Appear on hover) */}
        <div className={`absolute top-0 left-0 w-full flex items-center justify-between p-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${widgetShape === 'circle' ? 'pt-8 px-10' : ''}`}>
          <div className="relative no-drag-region">
            <button 
              onClick={() => setShowSizes(!showSizes)}
              className="text-muted-foreground hover:text-foreground bg-background/50 hover:bg-background/80 backdrop-blur-sm p-1.5 rounded-full transition-colors shadow-sm border border-border/50"
              title="Resize Widget"
            >
              <LayoutTemplate size={16} />
            </button>
            {showSizes && (
              <div className="absolute top-full left-0 mt-2 bg-background border border-border shadow-xl rounded-xl flex flex-col overflow-hidden z-30 min-w-[100px]">
                <button onClick={() => handleResize('sm')} className={`px-4 py-2 text-sm hover:bg-muted ${widgetSize === 'sm' ? 'bg-primary/10 text-primary font-bold' : ''}`}>Small</button>
                <button onClick={() => handleResize('md')} className={`px-4 py-2 text-sm hover:bg-muted ${widgetSize === 'md' ? 'bg-primary/10 text-primary font-bold' : ''}`}>Medium</button>
                <button onClick={() => handleResize('lg')} className={`px-4 py-2 text-sm hover:bg-muted ${widgetSize === 'lg' ? 'bg-primary/10 text-primary font-bold' : ''}`}>Large</button>
              </div>
            )}
          </div>
          
          <button 
            onClick={closeWidget}
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 bg-background/50 backdrop-blur-sm p-1.5 rounded-full transition-colors shadow-sm border border-border/50 no-drag-region"
            title="Close Widget"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content area */}
        <div className={`flex flex-col items-center justify-center flex-1 w-full z-10 ${widgetSize === 'sm' ? 'gap-3' : 'gap-6'}`}>
          <h1 className={`${widgetSize === 'sm' ? 'text-base' : widgetSize === 'lg' ? 'text-3xl' : 'text-xl'} font-bold text-primary ${timerStyle === 'pixel' ? 'font-["Press_Start_2P"] text-[0.6em]' : ''} no-drag-region cursor-default`}>
            {isBreak ? 'Break Time!' : 'Focus Mode'}
          </h1>
          
          <div className={`relative flex items-center justify-center bg-background no-drag-region
            ${timerStyle === 'circular' ? 'border-4 border-secondary shadow-inner rounded-full' : 'rounded-2xl border border-border shadow-sm'}
            ${widgetSize === 'sm' ? (timerStyle === 'circular' ? 'w-24 h-24' : 'px-4 py-2') : widgetSize === 'lg' ? (timerStyle === 'circular' ? 'w-56 h-56 border-8' : 'px-10 py-6') : (timerStyle === 'circular' ? 'w-40 h-40' : 'px-8 py-4')}
          `}>
            <div className={`${getTimerFontClass()} ${widgetSize === 'sm' ? 'text-2xl' : widgetSize === 'lg' ? 'text-6xl' : 'text-4xl'} font-bold text-foreground`}>
              {formatTime(timeLeft)}
            </div>
          </div>

          <div className="flex gap-4 no-drag-region">
            <button 
              onClick={toggleTimer}
              className={`${widgetSize === 'sm' ? 'p-3' : widgetSize === 'lg' ? 'p-6' : 'p-4'} rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg hover:-translate-y-1 active:translate-y-0`}
            >
              {isActive ? <Pause size={widgetSize === 'sm' ? 16 : widgetSize === 'lg' ? 32 : 24} /> : <Play size={widgetSize === 'sm' ? 16 : widgetSize === 'lg' ? 32 : 24} />}
            </button>
            <button 
              onClick={resetTimer}
              className={`${widgetSize === 'sm' ? 'p-3' : widgetSize === 'lg' ? 'p-6' : 'p-4'} rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all shadow-md hover:-translate-y-1 active:translate-y-0`}
            >
              <RotateCcw size={widgetSize === 'sm' ? 16 : widgetSize === 'lg' ? 32 : 24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
