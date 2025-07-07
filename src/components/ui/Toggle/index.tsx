import { Props } from "@/components/props";
import "./toggle.scss";
import { createClassName } from "@/utils/create-class-name";
import { useAudio } from "@/contexts/audio-context";
import clickSound from "@/assets/audios/click.wav";
import { useState } from "react";
import Label from "@/components/common/Label";

interface ToggleProps extends Props {
    children: {
        name: string;
        description: string;
    }
    value: boolean;
    onChange: (value: boolean) => void;
}

type ToggleSliderState = "default" | "hovered";

const Toggle = ({
    className,
    children,
    value,
    onChange
}: ToggleProps) => {
    const { isReady, playSound } = useAudio();
    const [sliderState, setSliderState] = useState<ToggleSliderState>("default");
    const handleClick = () => {
        onChange(!value);
    }
    const handleMouseDown = () => {
        if (isReady) {
            playSound(clickSound);
        }
    }

    const handleSliderMouseEnter = () => {
        setSliderState("hovered");
    }

    const handleSliderMouseLeave = () => {
        setSliderState("default");
    }
    return (
        <div
            className={createClassName(className, "toggle-wrapper")}
            onClick={handleClick}
            onMouseDown={handleMouseDown}
            onMouseEnter={handleSliderMouseEnter}
            onMouseLeave={handleSliderMouseLeave}
        >
            <div className="toggle-labels">
                <div className="toggle-name">
                    <Label fontColor="#ffffff" fontSize="16px" textAlign="left">
                        {children.name}
                    </Label>
                </div>
                <div className="toggle-description">
                    <Label fontColor="#d0d1d4" fontSize="15px" textAlign="left" style={{ lineHeight: 1 }}>
                        {children.description}
                    </Label>
                </div>
            </div>
            <div
                className={createClassName("toggle", value ? "on" : "off")}

            >
                <div
                    className={`toggle-slider ${sliderState}`}
                >
                    <div className="toggle-slider-top">
                        <div className="toggle-slider-top-top-left-edge"></div>
                        <div className="toggle-slider-top-bottom-right-edge"></div>
                    </div>
                    <div className="toggle-slider-side"></div>
                </div>
                <div className="toggle-background">
                    <div className="toggle-top-left-edge"></div>
                    <div className="toggle-bottom-right-edge"></div>
                    <div className="toggle-enable-side">
                        <div className="toggle-enable-side-logo">

                        </div>
                    </div>
                    <div className="toggle-disable-side">
                        <div className="toggle-disable-side-logo">
                            <div className="toggle-disable-side-logo-center">
                                <div className="toggle-disable-side-logo-left"></div>
                                <div className="toggle-disable-side-logo-right"></div>
                                <div className="toggle-disable-side-logo-top"></div>
                                <div className="toggle-disable-side-logo-bottom"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Toggle;