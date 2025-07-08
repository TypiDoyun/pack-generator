import { useState } from "react";
import { PageProps } from "./page-props";
import GameScreen from "@/components/ui/GameScreen";

import "@/styles/delete-pack.scss";
import { SelectScreen } from "@/components/ui/SelectScreen";
import path from "path-browserify";

interface DeletePackPage extends PageProps {}

export const DeletePackPage = (props: DeletePackPage) => {
    const { onNavigateBack } = props;
    const [ tabIndex, setTabIndex ] = useState(0);
    const [ reloadKey, setReloadKey ] = useState(false);

    const deletePack = async (packType: number, packName: string) => {
        const mojangPath = await window.electronAPI.getComMojangPath();
        if (!mojangPath) {
            console.error("Failed to get Mojang path");
            return;
        }

        if (packType === 0) { // Addons
            const devPacksPath = path.join(mojangPath, "development_packs");
            const addonsPath = path.join(devPacksPath, "addons");
            const packPath = path.join(addonsPath, packName);
            const filesAndFolders = (await window.electronAPI.list(packPath, "all"))
                .filter(file => path.basename(file.replace(/\\/g, "/")) !== "behavior_pack" && path.basename(file.replace(/\\/g, "/")) !== "resource_pack");
            
            await window.electronAPI.delete(path.join(mojangPath, "development_behavior_packs", `${packName} [BP]`));
            await window.electronAPI.delete(path.join(mojangPath, "development_resource_packs", `${packName} [RP]`));

            await window.electronAPI.createFolder(path.join(devPacksPath, "trash", "addons", packName));
            await window.electronAPI.moveFilesAndFolders(filesAndFolders, path.join(devPacksPath, "trash", "addons", packName));

            const behaviorPackPath = path.join(packPath, "behavior_pack");
            const behaviorPackFilesAndFolders = (await window.electronAPI.list(behaviorPackPath, "all"))
                .filter(file => path.basename(file.replace(/\\/g, "/")) !== "node_modules");
            const resourcePackPath = path.join(packPath, "resource_pack");
            const resourcePackFilesAndFolders = await window.electronAPI.list(resourcePackPath, "all");
            await window.electronAPI.createFolder(path.join(devPacksPath, "trash", "addons", packName, "behavior_pack"));
            await window.electronAPI.moveFilesAndFolders(behaviorPackFilesAndFolders, path.join(devPacksPath, "trash", "addons", packName, "behavior_pack"));
            await window.electronAPI.createFolder(path.join(devPacksPath, "trash", "addons", packName, "resource_pack"));
            await window.electronAPI.moveFilesAndFolders(resourcePackFilesAndFolders, path.join(devPacksPath, "trash", "addons", packName, "resource_pack"));
            await window.electronAPI.delete(packPath);
        }
        else if (packType === 1) { // Resource Packs
            const devPacksPath = path.join(mojangPath, "development_packs");
            const resourcePacksPath = path.join(devPacksPath, "resource_packs");
            const packPath = path.join(resourcePacksPath, packName);
            const filesAndFolders = await window.electronAPI.list(packPath, "all");

            await window.electronAPI.delete(path.join(mojangPath, "development_resource_packs", `${packName} [RP]`));

            await window.electronAPI.createFolder(path.join(devPacksPath, "trash", "resource_packs", packName));
            await window.electronAPI.moveFilesAndFolders(filesAndFolders, path.join(devPacksPath, "trash", "resource_packs", packName));
            await window.electronAPI.delete(packPath);
        }
        else if (packType === 2) { // Behavior Packs
            const devPacksPath = path.join(mojangPath, "development_packs");
            const behaviorPacksPath = path.join(devPacksPath, "behavior_packs");
            const packPath = path.join(behaviorPacksPath, packName);
            const filesAndFolders = (await window.electronAPI.list(packPath, "all"))
                .filter(file => path.basename(file.replace(/\\/g, "/")) !== "node_modules");

            await window.electronAPI.delete(path.join(mojangPath, "development_behavior_packs", `${packName} [BP]`));

            await window.electronAPI.createFolder(path.join(devPacksPath, "trash", "behavior_packs", packName));
            await window.electronAPI.moveFilesAndFolders(filesAndFolders, path.join(devPacksPath, "trash", "behavior_packs", packName));
            await window.electronAPI.delete(packPath);
        }
        setReloadKey(k => !k);
        console.log(`Pack ${packName} of type ${packType} deleted successfully.`);
    }

    return (
        <div className="delete-pack-page page">
            <GameScreen
                title="Delete Pack"
                returnButton="yes"
                onReturn={onNavigateBack}
            >
                <SelectScreen
                    tabIndex={tabIndex}
                    onTabChange={setTabIndex}
                    onClick={deletePack}
                    reloadKey={reloadKey}
                />
            </GameScreen>
        </div>
    );
};
