import { AnimatePresence, motion, Variants } from "framer-motion";
import "./App.scss";
import Panorama from "./components/common/Panorama";
import { AudioProvider } from "./contexts/audio-context";
import { NavigateContext } from "./contexts/navigate-context";
import { usePageTransitions } from "./hooks/use-page-transition";
import { useState } from "react";
import { MainPage } from "./pages/main";
import { CreateSettingsPage } from "./pages/create-settings";
import { PackContext } from "./contexts/pack-context";
import { ResourcePackSettingsPage } from "./pages/resource-pack-settings";
import { BehaviorPackSettingsPage } from "./pages/behavior-pack-settings";
import path from "path-browserify"
import { DeletePackPage } from "./pages/delete-pack";
import { DeployPackPage } from "./pages/deploy-pack";

type PackInfoJSON = {
    createdAt: number;
    packType: "resource";
} | {
    createdAt: number;
    packType: "behavior" | "addon";
    languageType: number; // 0: JavaScript, 1: TypeScript
    useWebpack: boolean;
} 

type PackageJSON = {
    name: string;
    version: string;
    main: string;
    scripts: Record<string, string>;
    keywords: string[];
    author: string;
    license: string;
    description: string;
    dependencies: Record<string, string>;
    devDependencies: Record<string, string>;
    type: "module";
    overrides?: Record<string, string>;
}

const App = () => {
    const variants: Variants = {
        // custom: direction 값을 받습니다.
        enter: (direction: "forward" | "back") => {
            return {
                x: direction === "forward" ? "100%" : "-100%", // 넘어가기: 오른쪽에서, 돌아가기: 왼쪽에서
                opacity: 1,
                transition: {
                    ease: "easeOut"
                }
            }
        },
        center: () => {
            return {
                x: 0,
                opacity: 1,
                transition: {
                    duration: 0.3,
                    // duration: 1,
                    ease: "easeOut"
                }
            }
        },
        exit: (direction: "forward" | "back") => {
            return {
                x: direction === "forward" ? "-100%" : "100%", // 넘어가기: 왼쪽으로, 돌아가기: 오른쪽으로
                opacity: 1,
                transition: {
                    duration: 0.25,
                    // duration: 1,
                    ease: "easeOut"
                }
            }
        }
    };
    const { currentPage, navigateForward, navigateBack, direction } = usePageTransitions("MainMenu"); // setCurrentPage 추가
    const [ canNavigate, setCanNavigate ] = useState<boolean>(true); // 페이지 이동 가능 여부를 관리합니다.

    const [ packName, setPackName ] = useState<string>("");
    const [ packDescription, setPackDescription ] = useState<string>("");
    const [ packType, setPackType ] = useState<number>(2); // 0: Resource Pack Only, 1: Behavior Pack Only, 2: Both
    const [ isCreating, setIsCreating ] = useState<boolean>(false);
    const [ useWebpack, setUseWebpack ] = useState<boolean>(true);
    const [ languageType, setLanguageType ] = useState<number>(1); // 0: JavaScript, 1: TypeScript
    const [ useVecsTs, setUseVecsTs ] = useState<boolean>(false);
    const [ serverLibVersion, setServerLibVersion ] = useState<string>("1.0.0");
    const [ serverLibVersionType, setServerLibVersionType ] = useState<number>(2); // 0: default, 1: beta, 2: alpha
    const [ serverUILibVersion, setServerUILibVersion ] = useState<string>("1.0.0");
    const [ openVSCode, setOpenVSCode ] = useState<boolean>(false);

    const createPack = async () => {
        setIsCreating(true);
        const mojangPath = await window.electronAPI.getComMojangPath();

        if (!mojangPath) {
            setIsCreating(false);
            console.error("com.mojang 경로를 찾을 수 없습니다.");
            return;
        }

        const devPacksPath = path.join(mojangPath, "development_packs");
        const devBehaviorPacksPath = path.join(mojangPath, "development_behavior_packs");
        const devResourcePacksPath = path.join(mojangPath, "development_resource_packs");

        const createResourcePack = packType === 0 || packType === 2;
        const createBehaviorPack = packType === 1 || packType === 2;

        const resourcePackUUID = crypto.randomUUID();
        const resourcePackResourceModuleUUID = crypto.randomUUID();
        const behaviorPackUUID = crypto.randomUUID();
        const behaviorPackScriptModuleUUID = crypto.randomUUID();
        const resourcePackManifest: any = {
            format_version: 2,
            header: {
                name: `${packName} [RP]`,
                description: `${packDescription}`,
                min_engine_version: [
                    1,
                    20,
                    80
                ],
                uuid: resourcePackUUID,
                version: [
                    1,
                    0,
                    0
                ]
            },
            modules: [
                {
                    type: "resources",
                    uuid: resourcePackResourceModuleUUID,
                    version: [
                        1,
                        0,
                        0
                    ]
                }
            ],
            dependencies: []
        };
        const behaviorPackManifest: any = {
            format_version: 2,
            header: {
                name: `${packName} [BP]`,
                description: `${packDescription}`,
                min_engine_version: [
                    1,
                    20,
                    80
                ],
                uuid: behaviorPackUUID,
                version: [
                    1,
                    0,
                    0
                ]
            },
            modules: [
                {
                    type: "script",
                    uuid: behaviorPackScriptModuleUUID,
                    version: [
                        1,
                        0,
                        0
                    ],
                    entry: "scripts/main.js"
                }
            ],
            dependencies: []
        };

        let pathToCreateResourcePack = path.join(devPacksPath, "addons", packName, "resource_pack");
        let pathToCreateBehaviorPack = path.join(devPacksPath, "addons", packName, "behavior_pack");

        if (createResourcePack && createBehaviorPack) { // 리소스팩과 행동팩을 모두 생성하는 경우
            resourcePackManifest.dependencies.push({
                uuid: behaviorPackUUID,
                version: [
                    1,
                    0,
                    0
                ]
            });
            behaviorPackManifest.dependencies.push({
                uuid: resourcePackUUID,
                version: [
                    1,
                    0,
                    0
                ]
            });
        }

        if (createResourcePack) { // 리소스팩 생성
            if (!createBehaviorPack) { // 행동팩을 생성하지 않는 경우
                pathToCreateResourcePack = path.join(devPacksPath, "resource_packs", packName);
            }
            console.log("리소스팩 생성 경로:", pathToCreateResourcePack);

            const linkPath = path.join(devResourcePacksPath, `${packName} [RP]`);
            const [ exists, linkExists ] = await Promise.all([
                window.electronAPI.exists(pathToCreateResourcePack),
                window.electronAPI.exists(linkPath)
            ]);
            if (exists) {
                setIsCreating(false);
                console.error("리소스팩이 이미 존재합니다.");
                return;
            }
            if (linkExists) {
                setIsCreating(false);
                console.error("리소스팩 링크가 이미 존재합니다.");
                return;
            }
            await window.electronAPI.createFolder(pathToCreateResourcePack);
            await window.electronAPI.writeFile(
                path.join(pathToCreateResourcePack, "manifest.json"),
                JSON.stringify(resourcePackManifest, null, 4)
            );
            await window.electronAPI.copyAsset("pack_icon.png", path.join(pathToCreateResourcePack, "pack_icon.png"));
            await window.electronAPI.createSymlink(
                pathToCreateResourcePack,
                path.join(devResourcePacksPath, `${packName} [RP]`)
            );
            console.log("리소스팩 생성 완료:", pathToCreateResourcePack);
        }
        if (createBehaviorPack) { // 행동팩 생성
            if (!createResourcePack) { // 리소스팩을 생성하지 않는 경우
                pathToCreateBehaviorPack = path.join(devPacksPath, "behavior_packs", packName);
            }
            console.log("행동팩 생성 경로:", pathToCreateBehaviorPack);

            behaviorPackManifest.dependencies.push({
                module_name: "@minecraft/server",
                version: `${serverLibVersion}${serverLibVersionType === 0 ? "" : serverLibVersionType === 1 ? "-beta" : "-alpha"}`
            });
            behaviorPackManifest.dependencies.push({
                module_name: "@minecraft/server-ui",
                version: `${serverUILibVersion}${serverLibVersionType === 0 ? "" : serverLibVersionType === 1 ? "-beta" : "-alpha"}`
            });

            const linkPath = path.join(devBehaviorPacksPath, `${packName} [BP]`);
            const [ exists, linkExists ] = await Promise.all([
                window.electronAPI.exists(pathToCreateBehaviorPack),
                window.electronAPI.exists(linkPath)
            ]);
            if (exists) {
                setIsCreating(false);
                console.error("행동팩이 이미 존재합니다.");
                return;
            }
            if (linkExists) {
                setIsCreating(false);
                console.error("행동팩 링크가 이미 존재합니다.");
                return;
            }
            await window.electronAPI.createFolder(pathToCreateBehaviorPack);
            await window.electronAPI.writeFile(
                path.join(pathToCreateBehaviorPack, "manifest.json"),
                JSON.stringify(behaviorPackManifest, null, 4)
            );
            await window.electronAPI.copyAsset("pack_icon.png", path.join(pathToCreateBehaviorPack, "pack_icon.png"));

            const commands = [];

            commands.push(`install-mc${serverLibVersionType === 0 ? "" : "-beta"}`);
            window.electronAPI.copyAsset("prettierrc.js", path.join(pathToCreateBehaviorPack, ".prettierrc.js"));
            if (languageType === 1) { // TypeScript인 경우
                window.electronAPI.copyAsset("tseslint.config.js", path.join(pathToCreateBehaviorPack, "eslint.config.js"));
                commands.push("install-dev-tseslint");
            }
            else {
                window.electronAPI.copyAsset("jseslint.config.js", path.join(pathToCreateBehaviorPack, "eslint.config.js"));
                commands.push("install-dev-jseslint");
            }

            const packageJson: PackageJSON = {
                name: `${packName.replaceAll(" ", "-").toLowerCase()}`,
                version: "1.0.0",
                main: "webpack.config.js",
                scripts: {},
                keywords: [],
                author: "",
                license: "ISC",
                description: "",
                dependencies: {},
                devDependencies: {},
                type: "module"
            };

            window.electronAPI.createFolder(path.join(pathToCreateBehaviorPack, "scripts"));

            if (useWebpack) {
                commands.push("install-dev-webpack");
                window.electronAPI.createFolder(path.join(pathToCreateBehaviorPack, "src"));
                if (languageType === 0) { // JavaScript
                    packageJson.scripts["build"] = "webpack --config webpack.config.js";
                    packageJson.scripts["watch"] = "webpack --watch --config webpack.config.js";
                }
                else { // TypeScript
                    packageJson.scripts["build"] = "tsc -p tsconfig.json && webpack --config webpack.config.js";
                    packageJson.scripts["watch:tsc"] = "tsc -p tsconfig.json --watch";
                    packageJson.scripts["watch:webpack"] = "webpack --watch --config webpack.config.js";
                    packageJson.scripts["watch"] = "npm-run-all --parallel watch:tsc watch:webpack";
                    commands.push("install-dev-typescript");
                    commands.push("install-dev-npm-run-all");
                }
                if (useVecsTs) {
                    commands.push("install-vecs-ts");
                }
                await window.electronAPI.copyAsset(
                    "tsconfig.json",
                    path.join(pathToCreateBehaviorPack, "tsconfig.json")
                );
                await window.electronAPI.writeFile(
                    path.join(pathToCreateBehaviorPack, "src", `main.${languageType === 0 ? "js" : "ts"}`),
                    `console.error("Hello, ${packName} [BP]!");`
                );
                await window.electronAPI.copyAsset("webpack.config.js", path.join(pathToCreateBehaviorPack, "webpack.config.js"));
            }
            else {
                await window.electronAPI.writeFile(
                    path.join(pathToCreateBehaviorPack, "scripts", `main.${languageType === 0 ? "js" : "ts"}`),
                    `console.error("Hello, ${packName} [BP]!");`
                );
            }
            await window.electronAPI.writeFile(
                path.join(pathToCreateBehaviorPack, "package.json"),
                JSON.stringify(packageJson, null, 4)
            );
            if (commands.length !== 0) {
                await window.electronAPI.runCommandsInDirectory(commands, pathToCreateBehaviorPack);
            }
            await window.electronAPI.createSymlink(
                pathToCreateBehaviorPack,
                path.join(devBehaviorPacksPath, `${packName} [BP]`)
            );
        }
        const gitignoreContent = "**/node_modules\n**/.env";
        if (createResourcePack && createBehaviorPack) {
            const packInfo: PackInfoJSON = {
                createdAt: Date.now(),
                packType: "addon",
                languageType: languageType,
                useWebpack: useWebpack
            };
            await window.electronAPI.createFolder(path.join(devPacksPath, "addons", packName));
            await window.electronAPI.writeFile(
                path.join(devPacksPath, "addons", packName, "pack_info.json"),
                JSON.stringify(packInfo, null, 4)
            );
            const addonPath = path.join(devPacksPath, "addons", packName);
            await window.electronAPI.runCommandsInDirectory([
                "git-init"
            ], addonPath);
            await window.electronAPI.writeFile(
                path.join(addonPath, ".gitignore"),
                gitignoreContent
            );
            if (openVSCode) {
                await window.electronAPI.openVSCodeWithWorkspaces([
                    addonPath,
                ]);
            } 
        }
        else if (createResourcePack) {
            const packInfo: PackInfoJSON = {
                createdAt: Date.now(),
                packType: "resource"
            };
            await window.electronAPI.createFolder(path.join(devPacksPath, "resource_packs", packName));
            await window.electronAPI.writeFile(
                path.join(devPacksPath, "resource_packs", packName, "pack_info.json"),
                JSON.stringify(packInfo, null, 4)
            );
            await window.electronAPI.runCommandsInDirectory([
                "git-init"
            ], pathToCreateResourcePack);
            await window.electronAPI.writeFile(
                path.join(pathToCreateResourcePack, ".gitignore"),
                gitignoreContent
            );
            if (openVSCode) {
                await window.electronAPI.openVSCodeWithWorkspaces([pathToCreateResourcePack]);
            }
        }
        else if (createBehaviorPack) {
            const packInfo: PackInfoJSON = {
                createdAt: Date.now(),
                packType: "behavior",
                languageType: languageType,
                useWebpack: useWebpack
            };
            await window.electronAPI.createFolder(path.join(devPacksPath, "behavior_packs", packName));
            await window.electronAPI.writeFile(
                path.join(devPacksPath, "behavior_packs", packName, "pack_info.json"),
                JSON.stringify(packInfo, null, 4)
            );
            await window.electronAPI.runCommandsInDirectory([
                "git-init"
            ], pathToCreateBehaviorPack);
            await window.electronAPI.writeFile(
                path.join(pathToCreateBehaviorPack, ".gitignore"),
                gitignoreContent
            );
            if (openVSCode) {
                await window.electronAPI.openVSCodeWithWorkspaces([pathToCreateBehaviorPack]);
            }
        }

        setIsCreating(false);
    }

    return (
        <PackContext.Provider
            value={{
                packName,
                setPackName: (name: string) => {
                    const reg = /^(?:[a-zA-Z0-9-~ ][a-zA-Z0-9-._~ ]*)?$/;
                    if (!reg.test(name)) {
                        console.error("Invalid pack name:", name);
                        return;
                    }
                    if (name.length > 150) {
                        console.error("Pack name is too long:", name);
                        return;
                    }
                    setPackName(name);
                },
                packDescription,
                setPackDescription,
                packType,
                setPackType,
                createPack,
                isCreating,
                setIsCreating,
                useWebpack,
                setUseWebpack,
                languageType,
                setLanguageType,
                useVecsTs,
                setUseVecsTs,
                serverLibVersion,
                setServerLibVersion,
                serverLibVersionType,
                setServerLibVersionType,
                serverUILibVersion,
                setServerUILibVersion,
                openVSCode,
                setOpenVSCode
            }}
        >
            <NavigateContext.Provider value={{
                canNavigate,
                setCanNavigate,
            }}>
                <AudioProvider>
                    <div className="app">
                        <Panorama></Panorama>
                        <AnimatePresence initial={false} custom={direction} onExitComplete={() => {
                            setCanNavigate(true);
                        }}>
                            {/* key가 바뀌면 AnimatePresence는 다른 컴포넌트로 인식하여 애니메이션을 실행합니다. */}
                            {currentPage === "MainMenu" && (
                                <motion.div
                                    key="MainMenu"
                                    className="page-wrapper"
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                >
                                    <MainPage onNavigate={navigateForward} />
                                </motion.div>
                            )}

                            {currentPage === "CreateSettings" && (
                                <motion.div
                                    key="CreateSettings"
                                    className="page-wrapper"
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                >
                                    <CreateSettingsPage
                                        onNavigate={navigateForward}
                                        onNavigateBack={navigateBack}
                                    />
                                </motion.div>
                            )}

                            {currentPage === "ResourcePackSettings" && (
                                <motion.div
                                    key="ResourcePackSettings"
                                    className="page-wrapper"
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                >
                                    <ResourcePackSettingsPage
                                        onNavigate={navigateForward}
                                        onNavigateBack={navigateBack}
                                    />
                                </motion.div>
                            )}

                            {currentPage === "BehaviorPackSettings" && (
                                <motion.div
                                    key="BehaviorPackSettings"
                                    className="page-wrapper"
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                >
                                    <BehaviorPackSettingsPage
                                        onNavigate={navigateForward}
                                        onNavigateBack={navigateBack}
                                    />
                                </motion.div>
                            )}

                            {currentPage === "DeletePack" && (
                                <motion.div
                                    key="DeletePack"
                                    className="page-wrapper"
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                >
                                    <DeletePackPage
                                        onNavigate={navigateForward}
                                        onNavigateBack={navigateBack}
                                    />
                                </motion.div>
                            )}

                            {currentPage === "DeployPack" && (
                                <motion.div
                                    key="DeployPack"
                                    className="page-wrapper"
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                >
                                    <DeployPackPage
                                        onNavigate={navigateForward}
                                        onNavigateBack={navigateBack}
                                    />
                                </motion.div>
                            )}

                        </AnimatePresence>
                    </div>
                </AudioProvider>
            </NavigateContext.Provider>
        </PackContext.Provider>
    );
}

export default App;
