import Label from "@/components/common/Label"
import ListPanel from "@/components/common/ListPanel"
import PrimaryButton from "@/components/ui/Buttons/Primary"
import SecondaryButton from "@/components/ui/Buttons/Secondary"
import GameScreen from "@/components/ui/GameScreen"

import "@/styles/main.scss"
import { PageProps } from "./page-props"


interface MainPageProps extends PageProps {}

export const MainPage = (props: MainPageProps) => {
    return (
        <div className="main-page page">
            <GameScreen
                title="Pack Generator"
                returnButton="yes"
            >
                <ListPanel
                    className="main-panel"
                >
                    <Label
                        fontType="ten"
                        fontColor="#fff"
                        fontSize="24px"
                        textAlign="center"
                        style={{
                            alignSelf: "center",
                        }}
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
                        >Deploy Pack</SecondaryButton>
                    </div>
                </ListPanel>
            </GameScreen>
        </div>
    )
}