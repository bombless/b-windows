const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("bBrowser", { request: args => ipcRenderer.invoke("b:request", args) });
