declare global {
    const MAIN_WINDOW_VITE_DEV_SERVER_URL: string;
    const MAIN_WINDOW_VITE_NAME: string;
    interface Window {
        electronAPI: {
            exists: (path: string) => Promise<boolean>;
            createFolder: (path: string) => Promise<boolean>;
            writeFile: (path: string, data: string) => Promise<boolean>;
            readFile: (path: string) => Promise<string | undefined>;
            list: (directory: string, filter?: "files" | "folders" | "all") => Promise<string[]>;
            zip: (sources: string[], destination: string) => Promise<boolean>;
            getComMojangPath: () => Promise<string>;
            runCommandsInDirectory: (commands: string[], directory: string) => Promise<string>;
            copyAsset: (fileName: string, destinationPath: string) => Promise<boolean>;
            createSymlink: (target: string, linkPath: string) => Promise<boolean>;
            openVSCodeWithWorkspaces: (workspaces: string[]) => Promise<string>;
            getImageDataUrl: (filePath: string) => Promise<string>;
            moveFilesAndFolders: (sources: string[], destination: string) => Promise<boolean>;
            "delete": (filePath: string) => Promise<boolean>;
            isFolder: (filePath: string) => Promise<boolean>;
            copy: (sources: string[], destination: string) => Promise<boolean>;
            getPackInfo: (packPath: string, packType: "addon" | "resource" | "behavior") => Promise<(({
                createdAt: number;
                packType: "resource";
            } | {
                createdAt: number;
                packType: "behavior" | "addon";
                languageType: number; // 0: JavaScript, 1: TypeScript
                useWebpack: boolean;
            }) & {
                image: string;
            }) | null>;
        };
    }
}
export { };
