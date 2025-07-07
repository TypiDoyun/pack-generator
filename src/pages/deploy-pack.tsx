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
