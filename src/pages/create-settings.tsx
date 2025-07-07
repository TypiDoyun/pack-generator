import Label from "@/components/common/Label";
import ListPanel from "@/components/common/ListPanel";
import GameScreen from "@/components/ui/GameScreen";
import { PageProps } from "./page-props";
import ImageInput from "@/components/ui/ImageInput";
import TextBox from "@/components/ui/TextBox";
import ButtonRadio from "@/components/ui/ButtonRadio";
import PrimaryButton from "@/components/ui/Buttons/Primary";
import DestructiveButton from "@/components/ui/Buttons/Destructive";

interface CreateSettingsPageProps extends PageProps {}

export const CreateSettingsPage = (props: CreateSettingsPageProps) => {
    return (
        <div className="create-settings-page page">
            <GameScreen
                title="Create Settings"
                returnButton="yes"
                onReturn={() => {
                    props.onNavigateBack?.();
                }}
            >
                Hello
                {/* <ListPanel
                    className="create-settings-panel"
                >
                    <Label
                        fontType="ten"
                        fontColor="#fff"
                        fontSize="24px"
                        textAlign="center"
                        style={{
                            alignSelf: "center",
                        }}
                    >Settings Configuration</Label>
                    <div className="create-settings-details">
                        <ImageInput defaultImage={packIconPath} className="create-settings-image-input" onChange={setPackIconPath}></ImageInput>
                        <div className="create-settings-text-inputs">
                            <TextBox value={packName} onChange={setPackName} maxLength={20}>Name</TextBox>
                            <TextBox value={packDescription} onChange={setPackDescription} maxLength={50}>Description</TextBox>
                        </div>
                    </div>
                    <ButtonRadio
                        label="Pack Type"
                        selectedIndex={packType}
                        onChange={setPackType}
                        width="665px"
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
                            width="665px"
                            disabled={!packName || !packDescription || !nameReg.test(packName) || !nameReg.test(packDescription)}
                            onClick={goNextPage}
                        >
                            Create
                        </PrimaryButton>
                        <DestructiveButton
                            className="create-settings-reset-button"
                            fontType="ten"
                            fontSize="24px"
                            width="665px"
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
                </ListPanel> */}
            </GameScreen>
        </div>
    );
}