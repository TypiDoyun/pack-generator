import Label from "@/components/common/Label"
import ListPanel from "@/components/common/ListPanel"
import PrimaryButton from "@/components/ui/Buttons/Primary"
import SecondaryButton from "@/components/ui/Buttons/Secondary"
import GameScreen from "@/components/ui/GameScreen"

import "@/styles/main.scss"
import { PageProps } from "./page-props"
import DestructiveButton from "@/components/ui/Buttons/Destructive"


interface MainPageProps extends PageProps {}

export const MainPage = (props: MainPageProps) => {
    return (
        <div className="main-page page">
            <GameScreen
                title="Pack Generator"
                returnButton="no"
            >
                <ListPanel
                    className="main-panel"
                >
                    <Label
                        fontType="ten"
                        fontColor="#fff"
                        fontSize="24px"
                        textAlign="center"
                    >Pack Generator</Label>
                    <div className="main-buttons">
                        <PrimaryButton
                            width="100%"
                            fontType="ten"
                            fontSize="23px"
                            onClick={() => {
                                props.onNavigate("CreateSettings");
                            }}
                        >Create Pack</PrimaryButton>
                        <SecondaryButton
                            width="100%"
                            fontType="ten"
                            fontSize="23px"
                            onClick={() => {
                                props.onNavigate("DeployPack");
                            }}
                        >Deploy Pack</SecondaryButton>
                        <DestructiveButton
                            width="100%"
                            fontType="ten"
                            fontSize="23px"
                            onClick={() => {
                                props.onNavigate("DeletePack");
                            }}
                        >Delete Pack</DestructiveButton>
                    </div>
                </ListPanel>
            </GameScreen>
        </div>
    )
}