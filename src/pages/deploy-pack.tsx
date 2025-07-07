import { useState } from "react";
import { PageProps } from "./page-props";
import GameScreen from "@/components/ui/GameScreen";

import "@/styles/delete-pack.scss";
import { SelectScreen } from "@/components/ui/SelectScreen";
import path from "path-browserify";

interface DeployPackPage extends PageProps {}

export const DeployPackPage = (props: DeployPackPage) => {
    const { onNavigateBack } = props;
    const [ tabIndex, setTabIndex ] = useState(0);
    const [ reloadKey, setReloadKey ] = useState(false);

    const deployPack = async (packType: number, packName: string) => {
        const mojangPath = await window.electronAPI.getComMojangPath();
        if (!mojangPath) {
            console.error("Failed to get Mojang path");
            return;
        }

        const devPacksPath = path.join(mojangPath, "development_packs");
        const releasedPacksPath = path.join(devPacksPath, "released_packs");

        if (packType === 0) { // Addons
            const addonsPath = path.join(devPacksPath, "addons");
            const packPath = path.join(addonsPath, packName);
            const releasePath = path.join(releasedPacksPath, "addons", packName);
            const behaviorPackFilesAndFolders = (await window.electronAPI.list(path.join(packPath, "behavior_pack"), "all"))
                .filter(file => path.basename(file.replace(/\\/g, "/")) !== "node_modules");
            const resourcePackFilesAndFolders = await window.electronAPI.list(path.join(packPath, "resource_pack"), "all");
            const releaseBehaviorPackPath = path.join(releasePath, "behavior_pack");
            const releaseResourcePackPath = path.join(releasePath, "resource_pack");
            await window.electronAPI.createFolder(releaseBehaviorPackPath);
            await window.electronAPI.createFolder(releaseResourcePackPath);
            await window.electronAPI.copy(behaviorPackFilesAndFolders, releaseBehaviorPackPath);
            await window.electronAPI.copy(resourcePackFilesAndFolders, releaseResourcePackPath);
            await window.electronAPI.zip(
                [releaseBehaviorPackPath, releaseResourcePackPath],
                path.join(releasePath, `${packName}.mcaddon`),
            );
        }
        else if (packType === 1) { // Resource Packs
            const packPath = path.join(devPacksPath, "resource_packs", packName);
            const releasePath = path.join(releasedPacksPath, "resource_packs", packName);
            const filesAndFolders = await window.electronAPI.list(packPath, "all");
            await window.electronAPI.createFolder(releasePath);
            await window.electronAPI.zip(
                filesAndFolders,
                path.join(releasePath, `${packName}.mcpack`)
            );
        }
        else if (packType === 2) { // Behavior Packs
            const packPath = path.join(devPacksPath, "behavior_packs", packName);
            const releasePath = path.join(releasedPacksPath, "behavior_packs", packName);
            const filesAndFolders = (await window.electronAPI.list(packPath, "all"))
                .filter(file =>
                    path.basename(file.replace(/\\/g, "/")) !== "node_modules" &&
                    path.basename(file.replace(/\\/g, "/")) !== ".git" &&
                    path.basename(file.replace(/\\/g, "/")) !== ".gitignore"
                );

            console.log("Files and Folders to zip:", filesAndFolders.join(",\n"));
            await window.electronAPI.createFolder(releasePath);
            await window.electronAPI.zip(
                filesAndFolders,
                path.join(releasePath, `${packName}.mcpack`)
            );
        }
    }

    return (
        <div className="deploy-pack-page page">
            <GameScreen
                title="Deploy Pack"
                returnButton="yes"
                onReturn={onNavigateBack}
            >
                <SelectScreen
                    tabIndex={tabIndex}
                    onTabChange={setTabIndex}
                    onClick={deployPack}
                    reloadKey={reloadKey}
                />
            </GameScreen>
        </div>
    );
};
