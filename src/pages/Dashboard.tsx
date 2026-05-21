import { useState, useEffect } from 'react'
import { Settings, Timer, LogOut, CheckCircle, X, Minus, Square } from 'lucide-react'

export default function Dashboard() {
  const [theme, setTheme] = useState(localStorage.getItem('widgetTheme') || 'sakura')
  const [shape, setShape] = useState(localStorage.getItem('widgetShape') || 'circle')
  const [timerStyle, setTimerStyle] = useState(localStorage.getItem('widgetTimerStyle') || 'circular')
  const [widgetSize, setWidgetSize] = useState(localStorage.getItem('widgetSize') || 'md')

  // Save to localStorage when changed
  useEffect(() => {
    localStorage.setItem('widgetTheme', theme)
    localStorage.setItem('widgetShape', shape)
    localStorage.setItem('widgetTimerStyle', timerStyle)
    localStorage.setItem('widgetSize', widgetSize)
    // Dispatch a custom event so the widget can listen if it's open
    window.dispatchEvent(new Event('storage'))
  }, [theme, shape, timerStyle, widgetSize])

  const launchWidget = () => {
    window.ipcRenderer.send('launch-widget')
  }

  const handleMinimize = () => window.ipcRenderer.send('window-minimize')
  const handleMaximize = () => window.ipcRenderer.send('window-maximize')
  const handleClose = () => window.ipcRenderer.send('window-close')

  return (
    <div className="h-screen flex bg-background/90 text-foreground overflow-hidden rounded-xl border border-border/50 shadow-2xl backdrop-blur-xl drag-region">
      {/* Floating Window Controls */}
      <div className="absolute top-6 right-6 flex items-center gap-2 no-drag-region z-50">
        <button onClick={handleMinimize} className="p-2 bg-card/80 hover:bg-muted backdrop-blur-md rounded-xl text-muted-foreground transition-colors border border-border/50 shadow-sm">
          <Minus size={14} />
        </button>
        <button onClick={handleMaximize} className="p-2 bg-card/80 hover:bg-muted backdrop-blur-md rounded-xl text-muted-foreground transition-colors border border-border/50 shadow-sm">
          <Square size={12} />
        </button>
        <button onClick={handleClose} className="p-2 bg-card/80 hover:bg-destructive/90 hover:text-destructive-foreground backdrop-blur-md rounded-xl text-muted-foreground transition-colors border border-border/50 shadow-sm">
          <X size={14} />
        </button>
      </div>

      {/* Sidebar Navigation */}
      <div className="w-64 bg-card/50 border-r border-border/50 p-6 flex flex-col justify-between pt-12">
        <div className="no-drag-region">
          <div className="flex items-center gap-2 text-primary font-black text-xl mb-8 px-2">
            <Timer size={24} className="text-primary" /> Imer
          </div>
          <nav className="flex flex-col gap-2">
            <button className="flex items-center gap-3 w-full p-3 rounded-xl bg-primary text-primary-foreground font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
              <CheckCircle size={20} />
              <span>Dashboard</span>
            </button>
            <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground font-medium transition-colors">
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </nav>
        </div>
        
        <div className="no-drag-region">
          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-destructive/10 text-muted-foreground hover:text-destructive font-medium transition-colors">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 pt-12 overflow-y-auto no-drag-region">
        <header className="flex items-center justify-between mb-8 bg-card/40 p-6 rounded-3xl border border-border/50 backdrop-blur-sm pr-32">
          <div>
            <h2 className="text-3xl font-black text-foreground mb-1 tracking-tight">Welcome to Imer</h2>
            <p className="text-muted-foreground font-medium">Your cute & customizable focus companion.</p>
          </div>
          <button 
            onClick={launchWidget}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-bold shadow-primary/30 shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all active:translate-y-0"
          >
            <Timer size={20} />
            Launch Timer Widget
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Customization Card */}
          <div className="bg-card/60 p-6 rounded-3xl border border-border/50 shadow-sm backdrop-blur-sm col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold mb-6 text-foreground flex items-center gap-2">
              <Settings size={20} className="text-primary"/> Widget Customization
            </h3>
            
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
              {/* Themes */}
              <div>
                <h4 className="font-bold text-sm text-muted-foreground mb-3 uppercase tracking-wider">Color Theme</h4>
                <div className="flex flex-col gap-2">
                  {['sakura', 'pixel-green', 'midnight'].map(t => (
                    <button 
                      key={t}
                      onClick={() => setTheme(t)}
                      className={`p-3 rounded-xl border text-left font-medium transition-all ${theme === t ? 'border-primary bg-primary/10 text-primary' : 'border-transparent bg-muted/50 text-muted-foreground hover:bg-muted'}`}
                    >
                      {t === 'sakura' ? '🌸 Sakura Pink' : t === 'pixel-green' ? '👾 Pixel Green' : '🌌 Midnight Blue'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shapes */}
              <div>
                <h4 className="font-bold text-sm text-muted-foreground mb-3 uppercase tracking-wider">Widget Shape</h4>
                <div className="flex flex-col gap-2">
                  {['circle', 'square'].map(s => (
                    <button 
                      key={s}
                      onClick={() => setShape(s)}
                      className={`p-3 rounded-xl border text-left font-medium transition-all ${shape === s ? 'border-primary bg-primary/10 text-primary' : 'border-transparent bg-muted/50 text-muted-foreground hover:bg-muted'}`}
                    >
                      {s === 'circle' ? '⚪ Circular' : '⬛ Rounded Square'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h4 className="font-bold text-sm text-muted-foreground mb-3 uppercase tracking-wider">Widget Size</h4>
                <div className="flex flex-col gap-2">
                  {['sm', 'md', 'lg'].map(s => (
                    <button 
                      key={s}
                      onClick={() => setWidgetSize(s)}
                      className={`p-3 rounded-xl border text-left font-medium transition-all ${widgetSize === s ? 'border-primary bg-primary/10 text-primary' : 'border-transparent bg-muted/50 text-muted-foreground hover:bg-muted'}`}
                    >
                      {s === 'sm' ? '📏 Small' : s === 'md' ? '📐 Medium' : '📏 Large'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timer Style */}
              <div>
                <h4 className="font-bold text-sm text-muted-foreground mb-3 uppercase tracking-wider">Timer Style</h4>
                <div className="flex flex-col gap-2">
                  {['circular', 'digital', 'pixel'].map(ts => (
                    <button 
                      key={ts}
                      onClick={() => setTimerStyle(ts)}
                      className={`p-3 rounded-xl border text-left font-medium transition-all ${timerStyle === ts ? 'border-primary bg-primary/10 text-primary' : 'border-transparent bg-muted/50 text-muted-foreground hover:bg-muted'}`}
                    >
                      {ts === 'circular' ? '🔄 Progress Ring' : ts === 'digital' ? '⏱️ Digital Retro' : '🕹️ Pixel Font'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Integrations Placeholder */}
          <div className="bg-card/60 p-6 rounded-3xl border border-border/50 shadow-sm backdrop-blur-sm">
            <h3 className="text-lg font-bold mb-4 text-foreground">Integrations</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                <span className="font-medium text-foreground">Google Calendar</span>
                <span className="text-xs font-bold px-2 py-1 bg-secondary text-secondary-foreground rounded-full">Coming Soon</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                <span className="font-medium text-foreground">Notion</span>
                <span className="text-xs font-bold px-2 py-1 bg-secondary text-secondary-foreground rounded-full">Coming Soon</span>
              </div>
            </div>
          </div>
          
           {/* Stats Card */}
          <div className="bg-card/60 p-6 rounded-3xl border border-border/50 shadow-sm backdrop-blur-sm">
            <h3 className="text-lg font-bold mb-4 text-foreground">Today's Focus</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-primary">0</span>
              <span className="text-muted-foreground font-medium">sessions completed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
