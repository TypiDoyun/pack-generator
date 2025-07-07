import { app, BrowserWindow, ipcMain, dialog } from "electron";
import path from "path";
import isDev from "electron-is-dev";
import { access, readFile } from "fs/promises";

const createWindow = () => {
    // 브라우저 창 생성
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js'),
        },
    });

    ipcMain.handle('dialog:openFile', async (event, extensions) => {
        const { canceled, filePaths } = await dialog.showOpenDialog(win, {
            properties: ['openFile'],
            filters: [
                { name: 'Images', extensions: extensions },
                { name: 'All Files', extensions: ['*'] }
            ]
        });
        return { canceled, filePaths };
    });

    ipcMain.handle('image:toBase64', async (_event, filePath: string) => {
        if (!filePath) return null;

        try {
            // 1. 파일이 실제로 존재하는지 확인
            await access(filePath);

            // 2. 파일을 바이너리 버퍼(Buffer) 형태로 읽어옵니다.
            const buffer = await readFile(filePath);

            // 3. 파일 확장자를 통해 MIME 타입 결정
            const extension = path.extname(filePath).toLowerCase();
            let mimeType = '';
            if (extension === '.png') {
                mimeType = 'image/png';
            } else if (extension === '.jpg' || extension === '.jpeg') {
                mimeType = 'image/jpeg';
            } else if (extension === '.gif') {
                mimeType = 'image/gif';
            } else {
                // 지원하지 않는 형식이면 null 반환
                return null;
            }

            // 4. 버퍼를 Base64 문자열로 변환하고, 완전한 데이터 URI를 만듭니다.
            const base64Data = buffer.toString('base64');
            const dataUri = `data:${mimeType};base64,${base64Data}`;

            return dataUri;

        } catch (error) {
            console.error(`이미지 변환 오류 [${filePath}]:`, error);
            return null;
        }
    });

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
