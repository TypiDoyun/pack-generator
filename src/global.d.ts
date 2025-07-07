declare global {
    const MAIN_WINDOW_VITE_DEV_SERVER_URL: string;
    const MAIN_WINDOW_VITE_NAME: string;
    interface Window {
        electronAPI: {
            openFile: (extensions: string[]) => Promise<string | null>;
            imageToBase64: (filePath: string) => Promise<string | null>;
        };
    }
}
export { };