import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import isDev from "electron-is-dev";
import fs from "fs";

ipcMain.handle("exists", async (event, filePath: string) => {
    try {
        const fileExists = await fs.promises.access(filePath)
            .then(() => true)
            .catch(() => false);
        return fileExists;
    } catch (error) {
        console.error("Failed to check file existence:", error);
        return false;
    }
});
ipcMain.handle("createFolder", async (event, folderPath: string) => {
    try {
        await fs.promises.mkdir(folderPath, { recursive: true });
        return true;
    } catch (error) {
        console.error("Failed to create folder:", error);
        return false;
    }
});
ipcMain.handle("writeFile", async (event, filePath: string, data: string) => {
    try {
        await fs.promises.writeFile(filePath, data, "utf8");
        return true;
    } catch (error) {
        console.error("Failed to write file:", error);
        return false;
    }
});
ipcMain.handle("readFile", async (event, filePath: string) => {
    try {
        const data = await fs.promises.readFile(filePath, "utf8");
        return data;
    } catch (error) {
        console.error("Failed to read file:", error);
        return undefined;
    }
});
ipcMain.handle("list", async (event, directory: string, filter: "files" | "folders" | "all" = "all") => {
    try {
        const files = await fs.promises.readdir(directory, { withFileTypes: true });
        const result = files.map(file => {
            const filePath = path.join(directory, file.name);
            if (filter === "files" && file.isFile()) {
                return filePath;
            } else if (filter === "folders" && file.isDirectory()) {
                return filePath;
            } else if (filter === "all") {
                return filePath;
            }
            return null;
        }).filter(Boolean);
        return result;
    } catch (error) {
        console.error("Failed to list directory contents:", error);
        return [];
    }
});
ipcMain.handle("zip", async (event, sources: string[], destination: string) => {
    try {
        const output = fs.createWriteStream(destination);
        const archive = require("archiver")("zip", {
            zlib: { level: 0 } // 압축 레벨 설정
        });

        await new Promise<void>((resolve, reject) => {
            output.on("close", resolve);
            archive.on("error", reject);
            output.on("error", reject);

            archive.pipe(output);

            for (const sourcePath of sources) {
                if (fs.existsSync(sourcePath)) {
                    const stats = fs.statSync(sourcePath);
                    const name = path.basename(sourcePath);

                    if (stats.isDirectory()) {
                        archive.directory(sourcePath, name); // 폴더 추가
                    } else {
                        archive.file(sourcePath, { name }); // 파일 추가
                    }
                } else {
                    console.warn(`경고: 경로를 찾을 수 없어 건너뜁니다: ${sourcePath}`);
                }
            }

            archive.finalize();
        });

        console.log(`압축 파일 생성 완료: ${destination}`);
        return true;

    } catch (error) {
        console.error("압축 중 오류 발생:", error);
        return false;
    }
});
ipcMain.handle("getComMojangPath", () => {
    try {
        const mojangPath = path.join(
            app.getPath("home"),
            "AppData",
            "Local",
            "Packages",
            "Microsoft.MinecraftUWP_8wekyb3d8bbwe",
            "LocalState",
            "games",
            "com.mojang"
        );
        return mojangPath;
    } catch (error) {
        console.error("Failed to get Minecraft path:", error);
        return "";
    }
});
const commandMap: { [key: string]: string } = {
    "install-dev-webpack": "webpack webpack-cli", // Dev Module
    "install-dev-typescript": "typescript", // Dev Module
    "install-vecs-ts": "vecs-ts",
    "install-dev-npm-run-all": "npm-run-all", // Dev Module
    "install-mc": "@minecraft/server @minecraft/server-ui",
    "install-mc-beta": "@minecraft/server@beta @minecraft/server-ui@beta",
    "install-dev-tseslint": "eslint prettier @eslint/js typescript-eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-config-prettier globals", // Dev Module
    "install-dev-jseslint": "eslint @eslint/js prettier eslint-config-prettier globals", // Dev Module
    "open-vscode": "code .",
    "git-init": "git init",
};
ipcMain.handle("runCommandsInDirectory", async (event, commands: string[], directory: string) => {
    try {
        const { exec } = require("child_process");

        // 명령어가 commandMap에 정의되어 있는지 확인하고, 해당 명령어로 변환
        if (!commands || commands.length === 0) {
            throw new Error("No commands provided to run.");
        }
        for (const cmd of commands) {
            if (!commandMap[cmd]) {
                throw new Error(`Command "${cmd}" is not defined in commandMap.`);
            }
        }

        const npmModules: string[] = [];
        const npmDevModules: string[] = [];

        commands.forEach(cmd => {
            if (cmd.startsWith("install-")) {
                const isDevModule = cmd.startsWith("install-dev-");
                const modules = commandMap[cmd].split(" ");
                if (isDevModule) {
                    npmDevModules.push(...modules);
                }
                else {
                    npmModules.push(...modules);
                }
            }
        });


        let commandString = commands.filter(cmd => !cmd.startsWith("install-")).map(cmd => commandMap[cmd]).join(" && ");
        if (npmModules.length > 0) {
            commandString = `npm install ${npmModules.join(" ")} --legacy-peer-deps ${commandString.length > 0 ? `&& ${commandString}` : ""}`;
        } 
        if (npmDevModules.length > 0) {
            commandString = `npm install --save-dev ${npmDevModules.join(" ")} ${commandString.length > 0 ? `&& ${commandString}` : ""}`;
        }
        return new Promise((resolve, reject) => {
            exec(commandString, { cwd: directory }, (error: any, stdout: string, stderr: string) => {
                if (error) {
                    console.error(`Error executing commands: ${error.message}`);
                    reject(error);
                } else {
                    console.log(`Command output: ${stdout}`);
                    resolve(stdout);
                }
            });
        });
    } catch (error) {
        console.error("Failed to run commands in directory:", error);
        return "";
    }
});
ipcMain.handle("copyAsset", async (event, fileName: string, destinationPath: string) => {
    try {
        const sourcePath = isDev
            ? path.join(__dirname, `../assets/${fileName}`)
            : path.join(process.resourcesPath, "assets", fileName);

        await fs.promises.copyFile(sourcePath, destinationPath);

        return true;

    } catch (error) {
        console.error("Failed to copy asset:", error);
        return false;
    }
});
ipcMain.handle("createSymlink", async (event, target: string, linkPath: string) => {
    try {
        // 심볼릭 링크 생성
        await fs.promises.symlink(target, linkPath, "dir");
        return true;
    } catch (error) {
        console.error("Failed to create symlink:", error);
        return false;
    }
});
ipcMain.handle("openVSCodeWithWorkspaces", async (event, workspaces: string[]) => {
    try {
        const { exec } = require("child_process");

        // Visual Studio Code를 열고 워크스페이스 파일을 인자로 전달
        const command = `code ${workspaces.map(ws => `"${ws}"`).join(" ")}`;
        return new Promise((resolve, reject) => {
            exec(command, (error: any, stdout: string, stderr: string) => {
                if (error) {
                    console.error(`Error opening VSCode: ${error.message}`);
                    reject(error);
                } else {
                    console.log(`VSCode opened with workspaces: ${stdout}`);
                    resolve(stdout);
                }
            });
        });
    } catch (error) {
        console.error("Failed to open VSCode with workspaces:", error);
        return "";
    }
});
const getImageDataUrl = async (filePath: string): Promise<string | null> => {
    try {
        // 1. 파일 데이터를 버퍼로 읽기
        const fileBuffer = await fs.promises.readFile(filePath);
        // 2. 버퍼를 Base64 문자열로 인코딩
        const base64String = fileBuffer.toString('base64');
        // 3. 파일 확장자에 맞는 MIME 타입 가져오기
        const mimeType = `image/${path.extname(filePath).substring(1)}`;
        // 4. Data URL 형식으로 반환
        return `data:${mimeType};base64,${base64String}`;
    } catch (error) {
        console.error("이미지 파일 변환 실패:", error);
        return null;
    }
}
ipcMain.handle("getImageDataUrl", async (event, filePath: string) => {
    return getImageDataUrl(filePath);
});
ipcMain.handle("moveFilesAndFolders", async (event, sources: string[], destination: string) => {
    try {
        for (const source of sources) {
            const dest = path.join(destination, path.basename(source.replace(/\\/g, "/")));
            await fs.promises.rename(source, dest);
        }
        return true;
    } catch (error) {
        console.error("Failed to move files and folders:", error);
        return false;
    }
});
ipcMain.handle("delete", async (event, filePath: string) => {
    try {
        // 파일 또는 폴더 삭제
        if (fs.existsSync(filePath)) {
            if (fs.lstatSync(filePath).isDirectory()) {
                await fs.promises.rmdir(filePath, { recursive: true });
            }
            else {
                await fs.promises.unlink(filePath);
            }
            return true;
        }
        return false;
    } catch (error) {
        console.error("Failed to delete file or folder:", error);
        return false;
    }
});
ipcMain.handle("isFolder", async (event, filePath: string) => {
    try {
        const stats = await fs.promises.stat(filePath);
        return stats.isDirectory();
    } catch (error) {
        console.error("Failed to check if path is a folder:", error);   
        return false;
    }
});
ipcMain.handle("copy", async (event, sources: string[], destination: string) => {
    // 파일 또는 폴더를 복사하는 함수
    try {
        for (const source of sources) {
            const dest = path.join(destination, path.basename(source.replace(/\\/g, "/")));
            // 폴더인 경우 재귀적으로 복사
            const stats = await fs.promises.stat(source);
            if (stats.isDirectory()) {
                await fs.promises.cp(source, dest, { recursive: true });
            }
            else {
                await fs.promises.copyFile(source, dest);
            }
        }
        return true;
    } catch (error) {
        console.error("Failed to copy files:", error);
        return false;
    }
});
ipcMain.handle("getPackInfo", async (event, packPath: string, packType: "addon" | "resource" | "behavior") => {
    try {
        const packInfoPath = path.join(packPath, "pack_info.json");
        if (await fs.promises.access(packInfoPath).then(() => true).catch(() => false)) {
            const data = await fs.promises.readFile(packInfoPath, "utf8");
            const packInfo = JSON.parse(data);

            if (!packInfo) return null; // pack_info.json이 비어있으면 null 반환
            if (packInfo.createdAt === undefined) return null;
            if (packInfo.packType === undefined) return null;
            if (packInfo.packType !== "resource" && packInfo.packType !== "behavior" && packInfo.packType !== "addon") {
                return null; // pack_info.json의 packType이 유효하지 않으면 null 반환
            }
            if (packInfo.packType !== "resource" && (packInfo.useWebpack === undefined || packInfo.languageType === null)) {
                return null; // pack_info.json의 packType이 resource가 아니면 useWebpack과 languageType이 있어야 함
            }
            let imagePath: string;
            if (packType === "addon") {
                imagePath = path.join(packPath, "behavior_pack", "pack_icon.png");
            }
            else if (packType === "resource") {
                imagePath = path.join(packPath, "pack_icon.png");
            } else if (packType === "behavior") {
                imagePath = path.join(packPath, "pack_icon.png");
            } else {
                return null; // packType이 유효하지 않으면 null 반환
            }
            
            const imageDataUrl = await getImageDataUrl(imagePath);
            if (imageDataUrl === null) return null;

            return {
                image: imageDataUrl,
                ...packInfo
            };
        } else {
            return null; // pack_info.json이 없으면 null 반환
        }
    } catch (error) {
        console.error("Failed to get pack info:", error);
        return null;
    }
});

const createWindow = () => {
    // 브라우저 창 생성
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        icon: path.join(__dirname, 'icon.png'),
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, "preload.js"),
        },
    });

    win.removeMenu();

    // 개발 모드일 경우 React 개발 서버 주소를 로드하고,
    // 프로덕션 모드일 경우 빌드된 React 앱의 index.html 파일을 로드
    win.loadURL(
        isDev
            ? "http://localhost:3000"
            : `file://${path.join(__dirname, "../build/index.html")}`,
    );

    // 개발자 도구를 열기 (개발 모드에서만)
    if (isDev) {
        win.webContents.openDevTools();
    }
};

// Electron이 준비되면 창을 생성
app.whenReady().then(() => {
    createWindow();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// 모든 창이 닫히면 앱 종료 (macOS 제외)
app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
