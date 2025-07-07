import { Props } from "@/components/props";
import { createClassName } from "@/utils/create-class-name";
import { useEffect, useRef, useState } from "react";
import { useAudio } from "@/contexts/audio-context";
import clickSound from "@/assets/audios/click.wav";

import "./primary.scss";
import Label from "@/components/common/Label";

interface PrimaryButtonProps extends Props {
    children: string;
    onClick?: () => void;
    disabled?: boolean;
    width?: string;
    height?: string;
    fontSize?: string;
    fontType?: "regular" | "ten";
}

type PrimaryButtonState = "default" | "hovered" | "pressed";

const PrimaryButton = ({
    children,
    className = "",
    onClick,
    disabled = false,
    width = "317px",
    height = "62px",
    style = {},
    fontSize = "16px",
    fontType = "regular",
}: PrimaryButtonProps) => {
    const { isReady, playSound } = useAudio();
    const [buttonState, setButtonState] = useState<PrimaryButtonState>("default");
    const holding = useRef<boolean>(false);
    const buttonRef = useRef<HTMLDivElement>(null);
    const buttonStyle: React.CSSProperties = {
        width: width,
        height: height,
        ...style,
    };
    const classNames = ["primary-button-wrapper", buttonState];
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
                className="primary-button"
            >
                <div className="primary-button-top">
                    <div className="primary-button-top-left-edge"></div>
                    <div className="primary-button-bottom-right-edge"></div>
                    <Label fontColor="#ffffff" fontSize={fontSize} fontType={fontType}>
                        {children}
                    </Label>
                </div>
                <div className="primary-button-side"></div>
            </div>
        </div>
    )
}

export default PrimaryButton;