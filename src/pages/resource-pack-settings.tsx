import { useContext } from "react";
import { PageProps } from "./page-props";
import { PackContext } from "@/contexts/pack-context";
import GameScreen from "@/components/ui/GameScreen";
import Label from "@/components/common/Label";
import ListPanel from "@/components/common/ListPanel";
import PrimaryButton from "@/components/ui/Buttons/Primary";

import "@/styles/resource-pack-settings.scss";

interface ResourcePackSettingsPageProps extends PageProps {}

export const ResourcePackSettingsPage = (props: ResourcePackSettingsPageProps) => {
    const { onNavigate, onNavigateBack } = props;
    const { packType, isCreating, createPack } = useContext(PackContext);

    const buttonText = () => {
        if (packType === 0) {
            return "Create";
        } else {
            return "Next";
        }
    }
    return (
        <div className="resource-pack-settings-page page">
            <GameScreen
                title="Resource Settings"
                returnButton="yes"
                contentClassName="resource-pack-settings-content"
                onReturn={onNavigateBack}
            >
                <ListPanel className="resource-pack-settings-list-panel">
                    <Label
                        fontColor="#fff"
                        fontType="ten"
                        fontSize="24px"
                        textAlign="center"
                    >
                        Resource Options
                    </Label>
                    <Label
                        fontColor="#fff"
                        textAlign="center"
                        fontSize="16px"
                    >
                        Nothing To Do
                    </Label>
                    <PrimaryButton
                        className="resource-pack-settings-submit-button"
                        fontType="ten"
                        fontSize="24px"
                        width="100%"
                        onClick={() => {
                            if (packType === 2) {
                                onNavigate("BehaviorPackSettings");
                            }
                            else if (packType === 0) {
                                createPack();
                            }
                        }}
                        disabled={packType === 0 && isCreating}
                    >
                        {isCreating ? "Creating..." : buttonText()}
                    </PrimaryButton>
                </ListPanel>
                
            </GameScreen>
        </div>
    );
};
