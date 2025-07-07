import backImage from "@/assets/images/back.png";
import clickSound from "@/assets/audios/click.wav";
import { useContext, useEffect, useId, useRef } from "react";
import { useAudio } from "@/contexts/audio-context";

import "./nav.scss";
import { Props } from "@/components/props";
import { NavigateContext } from "@/contexts/navigate-context";
import Label from "@/components/common/Label";

interface NavProps extends Props {
    children: string;
    returnButton?: "yes" | "no";
    fontType?: "regular" | "ten";
    fontSize?: string;
    fontColor?: string;
    textStyle?: React.CSSProperties;
    onReturn?: () => void;
}

const Nav = ({
    children,
    returnButton = "yes",
    className = "",
    fontType = "regular",
    fontSize,
    fontColor,
    textStyle = {},
    onReturn,
}: NavProps) => {
    const { playSound, isReady } = useAudio();
    const holding = useRef<boolean>(false);
    const returned = useRef<boolean>(false);
    const returnButtonRef = useRef<HTMLSpanElement>(null);
    const { canNavigate, setCanNavigate } = useContext(NavigateContext);

    useEffect(() => {
        const returnElement = returnButtonRef.current;
        if (!returnElement) {
            return;
        }

        const handleMouseDown = () => {
            holding.current = true;
            console.log("Playing click sound", isReady);
            if (isReady) {
                playSound(clickSound);
            }
        }

        const handleMouseUp = () => {
            if (holding.current) {
                holding.current = false;
                if (onReturn) {
                    onReturn();
                }
            }
        };

        const handleWindowMouseUp = () => {
            holding.current = false;
        }

        const handleKeyDown = (eventData: KeyboardEvent) => {
            if (eventData.key === "Escape") {
                if (returned.current) {
                    return;
                }
                if (!canNavigate) return;
                returned.current = true;
                holding.current = false;
                setCanNavigate(false);
                if (onReturn) {
                    onReturn();
                }
            }
        }
        
        returnElement.addEventListener("mouseup", handleMouseUp);
        returnElement.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseleave", handleWindowMouseUp);
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            holding.current = false;
            returned.current = false;
            returnElement.removeEventListener("mouseup", handleMouseUp);
            returnElement.removeEventListener("mousedown", handleMouseDown);

            window.removeEventListener("mouseleave", handleWindowMouseUp);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [canNavigate, isReady, playSound]);

    return (
        <nav className={className}>
            <div className="nav-shadow">
                <div className="nav-content">
                    {returnButton === "yes" && (
                        <span ref={returnButtonRef} className="nav-back">
                            <img className="nav-back-icon" src={backImage}/>
                        </span>
                    )}
                    <Label className="nav-title" fontType={fontType} fontSize={fontSize} fontColor={fontColor} style={textStyle}>{children}</Label>
                </div>
            </div>
        </nav>
    );
}

export default Nav;