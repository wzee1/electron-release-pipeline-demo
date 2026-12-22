import { contextBridge, ipcRenderer } from "electron";

const api = {
  getVersion: (): Promise<string> => ipcRenderer.invoke("get-version"),
  checkForUpdates: (): Promise<string> => ipcRenderer.invoke("check-for-updates"),
  onStatus: (show: (message: string) => void) => {
    ipcRenderer.on("update-status", (_event, message: string) => show(message));
  },
};

export type Api = typeof api;

contextBridge.exposeInMainWorld("api", api);
