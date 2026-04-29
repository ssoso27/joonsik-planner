const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

function ensureAppFolders() {
  const userDir = app.getPath("userData");
  const folderNames = ["save", "assets", "logs", "share-queue"];
  folderNames.forEach((name) => {
    const fullPath = path.join(userDir, name);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  });
  return userDir;
}

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 920,
    minWidth: 1180,
    minHeight: 840,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const devServerUrl = process.env.VITE_DEV_SERVER_URL;
  if (devServerUrl) {
    mainWindow.loadURL(devServerUrl);
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }
}

app.whenReady().then(() => {
  ensureAppFolders();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

ipcMain.handle("get-app-paths", () => {
  const userDir = ensureAppFolders();
  return {
    userData: userDir,
    save: path.join(userDir, "save"),
    assets: path.join(userDir, "assets"),
    logs: path.join(userDir, "logs"),
    shareQueue: path.join(userDir, "share-queue"),
  };
});
