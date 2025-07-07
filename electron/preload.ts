import { contextBridge, ipcRenderer } from "electron";

console.log("Preload script loaded");

contextBridge.exposeInMainWorld("electronAPI", {
    exists: (path: string) => ipcRenderer.invoke("exists", path),

    createFolder: (path: string) => ipcRenderer.invoke("createFolder", path),

    writeFile: (path: string, data: string) => ipcRenderer.invoke("writeFile", path, data),

    list: (directory: string, filter: "files" | "folders" | "all" = "all") => ipcRenderer.invoke("list", directory, filter),

    zip: (sources: string[], destination: string) => ipcRenderer.invoke("zip", sources, destination),

    getComMojangPath: () => ipcRenderer.invoke("getComMojangPath"),

    runCommandsInDirectory: (commands: string[], directory: string) => ipcRenderer.invoke("runCommandsInDirectory", commands, directory),

    copyAsset: (fileName: string, destinationPath: string) => ipcRenderer.invoke("copyAsset", fileName, destinationPath),

    createSymlink: (target: string, linkPath: string) => ipcRenderer.invoke("createSymlink", target, linkPath),

    openVSCodeWithWorkspaces: (workspaces: string[]) => ipcRenderer.invoke("openVSCodeWithWorkspaces", workspaces),
});
