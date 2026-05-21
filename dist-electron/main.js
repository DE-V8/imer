import { BrowserWindow, app, ipcMain } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
//#region electron/main.ts
var __dirname = path.dirname(fileURLToPath(import.meta.url));
process.env.APP_ROOT = path.join(__dirname, "..");
var VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
var MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
var RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
var mainWindow;
var widgetWindow;
function createMainWindow() {
	mainWindow = new BrowserWindow({
		width: 800,
		height: 600,
		frame: false,
		transparent: true,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"),
			nodeIntegration: true
		}
	});
	mainWindow.webContents.on("did-finish-load", () => {
		mainWindow?.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
	});
	if (VITE_DEV_SERVER_URL) mainWindow.loadURL(VITE_DEV_SERVER_URL);
	else mainWindow.loadFile(path.join(RENDERER_DIST, "index.html"));
	mainWindow.on("closed", () => {
		mainWindow = null;
	});
}
function createWidgetWindow() {
	if (widgetWindow) {
		widgetWindow.focus();
		return;
	}
	widgetWindow = new BrowserWindow({
		width: 300,
		height: 400,
		frame: false,
		transparent: true,
		alwaysOnTop: true,
		resizable: false,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"),
			nodeIntegration: true
		}
	});
	if (VITE_DEV_SERVER_URL) widgetWindow.loadURL(`${VITE_DEV_SERVER_URL}#/widget`);
	else widgetWindow.loadFile(path.join(RENDERER_DIST, "index.html"), { hash: "widget" });
	widgetWindow.on("closed", () => {
		widgetWindow = null;
		if (mainWindow && !mainWindow.isVisible()) mainWindow.show();
	});
}
app.on("window-all-closed", () => {
	if (process.platform !== "darwin") {
		app.quit();
		mainWindow = null;
		widgetWindow = null;
	}
});
app.on("activate", () => {
	if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
});
app.whenReady().then(createMainWindow);
ipcMain.on("window-close", () => {
	app.quit();
});
ipcMain.on("window-minimize", () => {
	mainWindow?.minimize();
});
ipcMain.on("window-maximize", () => {
	if (mainWindow?.isMaximized()) mainWindow?.unmaximize();
	else mainWindow?.maximize();
});
ipcMain.on("launch-widget", () => {
	createWidgetWindow();
	mainWindow?.hide();
});
ipcMain.on("close-widget", () => {
	if (widgetWindow) widgetWindow.close();
	if (mainWindow) mainWindow.show();
});
ipcMain.on("resize-widget", (_, width, height) => {
	if (widgetWindow) widgetWindow.setSize(width, height, true);
});
//#endregion
export { MAIN_DIST, RENDERER_DIST, VITE_DEV_SERVER_URL };
