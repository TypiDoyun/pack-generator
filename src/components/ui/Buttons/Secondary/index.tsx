import { Props } from "@/components/props";
import { createClassName } from "@/utils/create-class-name";
import { useEffect, useRef, useState } from "react";
import { useAudio } from "@/contexts/audio-context";
import clickSound from "@/assets/audios/click.wav";

import "./secondary.scss";
import Label from "@/components/common/Label";

interface SecondaryButtonProps extends Props {
    children: string;
    onClick?: () => void;
    disabled?: boolean;
    width?: string;
    height?: string;
    fontSize?: string;
    fontType?: "regular" | "ten";
}

type SecondaryButtonState = "default" | "hovered" | "pressed";

const SecondaryButton = ({
    children,
    className = "",
    onClick,
    disabled = false,
    width = "317px",
    height = "62px",
    style = {},
    fontSize = "16px",
    fontType = "regular",
}: SecondaryButtonProps) => {
    const { isReady, playSound } = useAudio();
    const [buttonState, setButtonState] = useState<SecondaryButtonState>("default");
    const holding = useRef<boolean>(false);
    const buttonRef = useRef<HTMLDivElement>(null);
    const buttonStyle: React.CSSProperties = {
        width: width,
        height: height,
        ...style,
    };
    const classNames = ["secondary-button-wrapper", buttonState];
    if (disabled) {
        classNames.push("disabled");
    }

    useEffect(() => {
        const handleWindowMouseUp = () => {
            holding.current = false;
        }
        window.addEventListener("mouseup", handleWindowMouseUp);

        return () => {
            window.removeEventListener("mouseup", handleWindowMouseUp);
        };
    }, []);
    return (
        <div
            ref={buttonRef}
            className={createClassName(className, ...classNames)}
            style={buttonStyle}
            onMouseEnter={() => {
                if (!disabled) {
                    setButtonState("hovered");
                }
            }}
            onMouseLeave={() => {
                if (!disabled) {
                    setButtonState("default");
                }
            }}
            onMouseDown={() => {
                if (!disabled) {
                    setButtonState("pressed");
                    holding.current = true;
                    if (isReady) {
                        playSound(clickSound);
                    }
                }
            }}
            onMouseUp={() => {
                if (!disabled) {
                    setButtonState("hovered");
                    if (holding.current) {
                        onClick?.();
                    }
                    holding.current = false;
                }
            }}
        >
            <div
                className="secondary-button"
            >
                <div className="secondary-button-top">
                    <div className="secondary-button-top-left-edge"></div>
                    <div className="secondary-button-bottom-right-edge"></div>
                    <Label fontColor="#1e1e20" fontSize={fontSize} fontType={fontType}>
                        {children}
                    </Label>
                </div>
                <div className="secondary-button-side"></div>
            </div>
        </div>
    )
}

export default SecondaryButton;