export {};

declare global {
  interface Window {
    electronAPI: {
      openFile: (extensions: string[]) => Promise<string | undefined>;
      imageToBase64: (filePath: string) => Promise<string | undefined>;
    };
  }
}