import { PageProps } from "./page-props";
import Label from "@/components/common/Label";
import ListPanel from "@/components/common/ListPanel";
import ButtonRadio from "@/components/ui/ButtonRadio";
import PrimaryButton from "@/components/ui/Buttons/Primary";
import GameScreen from "@/components/ui/GameScreen";
import TextBox from "@/components/ui/TextBox";
import Toggle from "@/components/ui/Toggle";
import { PackContext } from "@/contexts/pack-context";
import { useContext } from "react";

import "@/styles/behavior-pack-settings.scss";

interface BehaviorPackSettingsPageProps extends PageProps {}

export const BehaviorPackSettingsPage = (props: BehaviorPackSettingsPageProps) => {
    const { onNavigateBack } = props;
    const {
        isCreating,
        languageType,
        setLanguageType,
        useWebpack,
        setUseWebpack,
        useVecsTs,
        setUseVecsTs,
        serverLibVersion,
        setServerLibVersion,
        serverLibVersionType,
        setServerLibVersionType,
        serverUILibVersion,
        setServerUILibVersion,
        serverUILibVersionType,
        setServerUILibVersionType,
        openVSCode,
        setOpenVSCode,

        createPack,
    } = useContext(PackContext);
    const versionReg = /^\d+\.\d+\.\d+$/;
    return (
        <div className="behavior-pack-settings-page page">
            <GameScreen
                title="Behavior Setting"
                returnButton="yes"
                contentClassName="behavior-pack-settings-content"
                onReturn={onNavigateBack}
            >
                <div className="main-menu-background"></div>
                <ListPanel
                    className="behavior-pack-settings-list-panel"
                    visibilities={[
                        true,
                        true,
                        true,
                        true,
                        true,
                        useWebpack,
                        true,
                        true,
                    ]}
                >
                    <Label fontColor="#fff" textAlign="center" fontType="ten" fontSize="28px">Behavior Options</Label>
                    <div className="behavior-pack-settings-version-inputs">
                        <TextBox
                            className="behavior-pack-settings-text-box"
                            value={serverLibVersion}
                            onChange={setServerLibVersion}
                            placeholder="Server Library Version"
                        >
                            Server Library Version
                        </TextBox>
                        <ButtonRadio
                            width="100%"
                            height="50px"
                            selectedIndex={serverUILibVersionType}
                            onChange={setServerUILibVersionType}
                        >
                            {[
                                {
                                    name: "Default",
                                },
                                {
                                    name: "Beta",
                                },
                                {
                                    name: "Alpha",
                                }
                            ]}
                        </ButtonRadio>
                    </div>
                    <div className="behavior-pack-settings-version-inputs">
                        <TextBox
                            className="behavior-pack-settings-text-box"
                            value={serverUILibVersion}
                            onChange={setServerUILibVersion}
                            placeholder="Server UI Library Version"
                        >
                            Server UI Library Version
                        </TextBox>
                        <ButtonRadio
                            width="100%"
                            height="50px"
                            selectedIndex={serverLibVersionType}
                            onChange={setServerLibVersionType}
                        >
                            {[
                                {
                                    name: "Default",
                                },
                                {
                                    name: "Beta",
                                },
                                {
                                    name: "Alpha",
                                }
                            ]}
                        </ButtonRadio>
                    </div>
                    <ButtonRadio
                        width="100%"
                        height="135px"
                        label="Language"
                        selectedIndex={languageType}
                        onChange={setLanguageType}
                    >
                        {[
                            {
                                name: "Use JavaScript",
                                description: "Use JavaScript for your behavior pack.",
                            },
                            {
                                name: "Use TypeScript",
                                description: "Use TypeScript for your behavior pack.",
                            }
                        ]}
                    </ButtonRadio>
                    <Toggle
                        className="behavior-pack-settings-toggle"
                        value={useWebpack}
                        onChange={setUseWebpack}
                    >
                        {{
                            name: "Use Webpack",
                            description: "Enable this to use webpack for building your behavior pack."
                        }}
                    </Toggle>
                    <Toggle
                        className="behavior-pack-settings-toggle"
                        value={useVecsTs}
                        onChange={setUseVecsTs}
                    >
                        {{
                            name: "Use Vecs-ts Library",
                            description: "Enable this to use the Vecs-ts library for vector operations in your behavior pack."
                        }}
                    </Toggle>
                    <Toggle
                        className="behavior-pack-settings-toggle"
                        value={openVSCode}
                        onChange={setOpenVSCode}
                    >
                        {{
                            name: "Open Visual Studio Code",
                            description: "Enable this to open Visual Studio Code for editing your behavior pack."
                        }}
                    </Toggle>
                    <div className="behavior-pack-settings-buttons">
                        <PrimaryButton
                            className="behavior-pack-settings-submit-button"
                            fontType="ten"
                            fontSize="24px"
                            width="665px"
                            onClick={() => {
                                createPack();
                            }}
                            disabled={versionReg.test(serverLibVersion) === false || versionReg.test(serverUILibVersion) === false || isCreating}
                        >
                            {isCreating ? "Creating..." : "Create"}
                        </PrimaryButton>
                    </div>
                </ListPanel>

            </GameScreen>
        </div>
    );
};