import Label from "@/components/common/Label";
import ListPanel from "@/components/common/ListPanel";
import GameScreen from "@/components/ui/GameScreen";
import { PageProps } from "./page-props";
import ImageInput from "@/components/ui/ImageInput";
import TextBox from "@/components/ui/TextBox";
import ButtonRadio from "@/components/ui/ButtonRadio";
import PrimaryButton from "@/components/ui/Buttons/Primary";
import DestructiveButton from "@/components/ui/Buttons/Destructive";
import { useContext } from "react";
import { PackContext } from "@/contexts/pack-context";

import "@/styles/create-settings.scss";

interface CreateSettingsPageProps extends PageProps {}

export const CreateSettingsPage = (props: CreateSettingsPageProps) => {
    const { onNavigate, onNavigateBack } = props;
    const { packName, setPackName, packDescription, setPackDescription, packType, setPackType } = useContext(PackContext);
    const goNextPage = () => {
        if (packName && packDescription) {
            if (packType === 0 || packType === 2) {
                onNavigate("ResourcePackSettings");
            }
            else {
                onNavigate("BehaviorPackSettings");
            }
        }
    }
    const nameReg = /^[a-zA-Z0-9_!@#$%^&*()\- ]+$/;
    return (
        <div className="create-settings-page page">
            <GameScreen
                title="Create Settings"
                returnButton="yes"
                contentClassName="create-settings-content"
                onReturn={onNavigateBack}
            >
                <div className="main-menu-background"></div>
                <ListPanel className="create-settings-list-panel">
                    <Label
                        fontColor="#fff"
                        fontType="ten"
                        fontSize="24px"
                        textAlign="center"
                    >
                        Details
                    </Label>
                    <div className="create-settings-text-inputs">
                        <TextBox
                            value={packName}
                            onChange={setPackName}
                            maxLength={20}
                            placeholder="Enter pack name"
                        >
                            Name
                        </TextBox>
                        <TextBox
                            value={packDescription}
                            onChange={setPackDescription}
                            maxLength={50}
                            placeholder="Enter pack description"
                        >
                            Description
                        </TextBox>
                    </div>
                    <ButtonRadio
                        label="Pack Type"
                        selectedIndex={packType}
                        onChange={setPackType}
                        width="100%"
                        className="create-settings-button-radio"
                    >
                        {[
                            { name: "Resource Pack Only", description: "Create a resource pack" },
                            { name: "Behavior Pack Only", description: "Create a behavior pack" },
                            { name: "Both", description: "Create both packs" },
                        ]}
                    </ButtonRadio>
                    <div className="create-settings-buttons">
                        <PrimaryButton
                            className="create-settings-submit-button"
                            fontType="ten"
                            fontSize="24px"
                            width="100%"
                            disabled={!packName || !packDescription || !nameReg.test(packName) || !nameReg.test(packDescription)}
                            onClick={goNextPage}
                        >
                            Create
                        </PrimaryButton>
                        <DestructiveButton
                            className="create-settings-reset-button"
                            fontType="ten"
                            fontSize="24px"
                            width="100%"
                            onClick={() => {
                                setPackName("");
                                setPackDescription("");
                                setPackType(2); // Reset to "Both"
                            }}
                            disabled={!packName && !packDescription && packType === 2}
                        >
                            Reset
                        </DestructiveButton>
                    </div>
                </ListPanel>
            </GameScreen>
        </div>
    );
}