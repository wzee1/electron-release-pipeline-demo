import path from "node:path";
import { app, BrowserWindow, ipcMain, type WebContents } from "electron";
import { autoUpdater } from "electron-updater";

// macOS only installs updates into signed apps, so there we just report them.
const canInstall = process.platform !== "darwin";
autoUpdater.autoDownload = canInstall;

async function checkForUpdates(sender: WebContents): Promise<string> {
  const result = await autoUpdater.checkForUpdates();
  if (!result) return "Update checks only work in the installed app.";
  if (!result.isUpdateAvailable) return "No update available.";

  const { version } = result.updateInfo;
  if (!canInstall) return `Version ${version} is available on the GitHub Releases page.`;

  sender.send("update-status", `Downloading version ${version}…`);
  await result.downloadPromise;
  return `Version ${version} is ready. Quit the app to install it.`;
}

ipcMain.handle("get-version", () => app.getVersion());
ipcMain.handle("check-for-updates", ({ sender }) =>
  checkForUpdates(sender).catch((error: Error) => `Update check failed: ${error.message.split("\n")[0]}`),
);

app.whenReady().then(() => {
  const window = new BrowserWindow({
    width: 480,
    height: 320,
    webPreferences: { preload: path.join(__dirname, "preload.js") },
  });
  window.loadFile(path.join(__dirname, "../static/index.html"));
});

app.on("window-all-closed", () => app.quit());
