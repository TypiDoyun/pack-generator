import { Props } from "@/components/props"
import Nav from "@/components/ui/Nav"

import "./game-screen.scss"
import { createClassName } from "@/utils/create-class-name";

interface GameScreenProps extends Props {
    children: React.ReactNode;
    title: string;
    returnButton?: "yes" | "no";
    contentClassName?: string;
    onReturn?: () => void;
}

const GameScreen = ({ children, title, returnButton, contentClassName, onReturn }: GameScreenProps) => {
    return (
        <div className="game-screen">
            <Nav
                className="game-screen-nav"
                fontType="ten"
                fontSize="22px"
                fontColor="#1e1e1f"
                returnButton={returnButton}
                textStyle={{
                    letterSpacing: "1px",
                }}
                onReturn={onReturn}
            >
                {title}
            </Nav>
            <div className={createClassName(contentClassName, "game-screen-content")}>
                {children}
            </div>
        </div>
    )
}

export default GameScreen;