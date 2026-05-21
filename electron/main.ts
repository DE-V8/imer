import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// The built directory structure
process.env.APP_ROOT = path.join(__dirname, '..')

// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST

let mainWindow: BrowserWindow | null
let widgetWindow: BrowserWindow | null

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    frame: false,
    transparent: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
    },
  })

  // Test active push message to Renderer-process.
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow?.webContents.send('main-process-message', (new Date).toLocaleString())
  })

  if (VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }
  
  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

function createWidgetWindow() {
  if (widgetWindow) {
    widgetWindow.focus()
    return
  }

  widgetWindow = new BrowserWindow({
    width: 300,
    height: 400,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false, // We handle resizing via IPC for predefined sizes
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
    },
  })

  if (VITE_DEV_SERVER_URL) {
    widgetWindow.loadURL(`${VITE_DEV_SERVER_URL}#/widget`)
  } else {
    widgetWindow.loadFile(path.join(RENDERER_DIST, 'index.html'), { hash: 'widget' })
  }

  widgetWindow.on('closed', () => {
    widgetWindow = null
    // If widget is closed by OS native methods, ensure main window is restored
    if (mainWindow && !mainWindow.isVisible()) {
      mainWindow.show()
    }
  })
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
    mainWindow = null
    widgetWindow = null
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createMainWindow()
  }
})

app.whenReady().then(createMainWindow)

// IPC Handlers
ipcMain.on('window-close', () => {
  app.quit()
})

ipcMain.on('window-minimize', () => {
  mainWindow?.minimize()
})

ipcMain.on('window-maximize', () => {
  if (mainWindow?.isMaximized()) {
    mainWindow?.unmaximize()
  } else {
    mainWindow?.maximize()
  }
})

ipcMain.on('launch-widget', () => {
  createWidgetWindow()
  mainWindow?.hide()
})

ipcMain.on('close-widget', () => {
  if (widgetWindow) {
    widgetWindow.close()
  }
  // The 'closed' event on widgetWindow will handle showing mainWindow, 
  // but let's be explicit here too just in case.
  if (mainWindow) {
    mainWindow.show()
  }
})

ipcMain.on('resize-widget', (_, width: number, height: number) => {
  if (widgetWindow) {
    widgetWindow.setSize(width, height, true) // animated resize
  }
})

