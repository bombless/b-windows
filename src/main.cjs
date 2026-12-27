const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("node:path");
function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 850,
    webPreferences: { preload: path.join(__dirname, "preload.cjs"), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadFile(path.join(__dirname, "index.html"));
}
ipcMain.handle("b:request", async (_event, { baseUrl, token, endpoint, method = "GET", body }) => {
  const url = new URL(endpoint, baseUrl);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Unsupported protocol");
  const response = await fetch(url, { method, headers: { Authorization: `Bearer ${token}`, ...(body ? { "content-type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined });
  if (!response.ok) throw new Error(`Server returned ${response.status}`);
  return response.headers.get("content-type")?.includes("image") ? Buffer.from(await response.arrayBuffer()).toString("base64") : response.json();
});
app.whenReady().then(createWindow);
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
