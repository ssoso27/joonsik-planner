const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("plannerDesktop", {
  getAppPaths: () => ipcRenderer.invoke("get-app-paths"),
});
