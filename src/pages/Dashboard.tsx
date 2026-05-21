import { Settings, Timer, LogOut, CheckCircle } from 'lucide-react'

export default function Dashboard() {
  const launchWidget = () => {
    window.ipcRenderer.send('launch-widget')
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-card border-r border-border p-6 flex flex-col justify-between drag-region">
        <div className="no-drag-region">
          <div className="flex items-center gap-3 mb-10">
            <Timer className="text-primary" size={28} />
            <h1 className="text-xl font-bold text-primary">Pomodoro</h1>
          </div>
          
          <nav className="flex flex-col gap-2">
            <button className="flex items-center gap-3 w-full p-3 rounded-xl bg-primary/10 text-primary font-medium text-left transition-colors">
              <CheckCircle size={20} />
              <span>Dashboard</span>
            </button>
            <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground font-medium text-left transition-colors">
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </nav>
        </div>
        
        <div className="no-drag-region">
          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-destructive/10 text-muted-foreground hover:text-destructive font-medium text-left transition-colors">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10 overflow-y-auto no-drag-region">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Welcome back!</h2>
            <p className="text-muted-foreground">Ready for another focused session?</p>
          </div>
          <button 
            onClick={launchWidget}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-bold shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all active:translate-y-0"
          >
            <Timer size={20} />
            Launch Timer Widget
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stats Card */}
          <div className="bg-card p-6 rounded-3xl border border-border shadow-sm">
            <h3 className="text-lg font-bold mb-4 text-foreground">Today's Focus</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-primary">0</span>
              <span className="text-muted-foreground font-medium">sessions completed</span>
            </div>
          </div>

          {/* Integrations Placeholder */}
          <div className="bg-card p-6 rounded-3xl border border-border shadow-sm">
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
        </div>
      </div>
    </div>
  )
}
