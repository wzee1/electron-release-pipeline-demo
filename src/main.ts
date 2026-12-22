import path from "node:path";
import { app, BrowserWindow, ipcMain } from "electron";

ipcMain.handle("get-version", () => app.getVersion());

app.whenReady().then(() => {
  const window = new BrowserWindow({
    width: 480,
    height: 320,
    webPreferences: { preload: path.join(__dirname, "preload.js") },
  });
  window.loadFile(path.join(__dirname, "../static/index.html"));
});

app.on("window-all-closed", () => app.quit());
