import { contextBridge, ipcRenderer } from "electron";

console.log("Preload script loaded");

contextBridge.exposeInMainWorld("electronAPI", {
    exists: (path: string) => ipcRenderer.invoke("exists", path),
    createFolder: (path: string) => ipcRenderer.invoke("createFolder", path),
    writeFile: (path: string, data: string) => ipcRenderer.invoke("writeFile", path, data),
    readFile: (path: string) => ipcRenderer.invoke("readFile", path),
    list: (directory: string, filter: "files" | "folders" | "all" = "all") => ipcRenderer.invoke("list", directory, filter),
    zip: (sources: string[], destination: string) => ipcRenderer.invoke("zip", sources, destination),
    getComMojangPath: () => ipcRenderer.invoke("getComMojangPath"),
    runCommandsInDirectory: (commands: string[], directory: string) => ipcRenderer.invoke("runCommandsInDirectory", commands, directory),
    copyAsset: (fileName: string, destinationPath: string) => ipcRenderer.invoke("copyAsset", fileName, destinationPath),
    createSymlink: (target: string, linkPath: string) => ipcRenderer.invoke("createSymlink", target, linkPath),
    openVSCodeWithWorkspaces: (workspaces: string[]) => ipcRenderer.invoke("openVSCodeWithWorkspaces", workspaces),
    getImageDataUrl: (filePath: string) => ipcRenderer.invoke("getImageDataUrl", filePath),
    moveFilesAndFolders: (sources: string[], destination: string) => ipcRenderer.invoke("moveFilesAndFolders", sources, destination),
    "delete": (filePath: string) => ipcRenderer.invoke("delete", filePath),
    isFolder: (filePath: string) => ipcRenderer.invoke("isFolder", filePath),
    copy: (sources: string[], destination: string) => ipcRenderer.invoke("copy", sources, destination),
    getPackInfo: (packPath: string, packType: "addon" | "resource" | "behavior") => ipcRenderer.invoke("getPackInfo", packPath, packType)
});
