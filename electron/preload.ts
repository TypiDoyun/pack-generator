import { contextBridge, ipcRenderer } from 'electron';
import fs from 'fs';

contextBridge.exposeInMainWorld('electronAPI', {
    openFile: async (extensions: string[]) => {
        const { canceled, filePaths } = await ipcRenderer.invoke('dialog:openFile', extensions);
        if (!canceled) {
            return filePaths[0];
        }
        return undefined;
    },
    imageToBase64: async (filePath: string) => {
        try {
            const data = fs.readFileSync(filePath);
            return `data:image/png;base64,${data.toString('base64')}`;
        } catch (error) {
            console.error('Failed to convert image to base64:', error);
            return undefined;
        }
    },
});
