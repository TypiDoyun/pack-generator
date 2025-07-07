import React, { useEffect, useId } from "react";
import "./button-radio.scss";
import clickSound from "@/assets/audios/click.wav";
import { Props } from "@/components/props";
import { useAudio } from "@/contexts/audio-context";
import Label from "@/components/common/Label";

interface ButtonRadioProps extends Props {
    children: {
        name: string;
        description?: string;
    }[];
    selectedIndex: number;
    label?: string;
    width?: string;
    height?: string;
    onChange?: (index: number) => void;
}

type CustomCss = React.CSSProperties & { [key: `--${string}`]: string | number };

const ButtonRadio = ({
    children,
    className = "",
    selectedIndex,
    label = "",
    width = "317px",
    height = "135px",
    onChange
}: ButtonRadioProps) => {
    const { playSound, isReady } = useAudio();
    const radioName = useId();
    const handleMouseDown = (index: number) => {
        const targetInput = document.querySelector<HTMLInputElement>(`#${radioName}-${index}`)!;
        if (isReady && !targetInput.checked) {
            playSound(clickSound);
        }
    };
    const handleChange = (index: number) => {
        onChange?.(index);
    }
    const variables = {
        "--radio-width": width,
        "--radio-height": height,
        "--radio-item-count": children.length,
        "--btn-color": "#d0d1d4",
        "--btn-text-color": "#1e1e1f",
        "--btn-active-color": "#3c8527",
    } as CustomCss;
    const handleClick = (index: number) => {
        const targetInput = document.querySelector<HTMLInputElement>(`#${radioName}-${index}`)!;
        if (targetInput && !targetInput.checked) {
            targetInput.checked = true;
            handleChange(index);
        }
    }
    useEffect(() => {
        const targetInput = document.querySelector<HTMLInputElement>(`#${radioName}-${selectedIndex}`)!;
        targetInput.checked = true;
    }, [selectedIndex])
    return (
        <div className={`radio-wrapper ${className}`} style={variables}>
            {children && <Label className="radio-label" textAlign="left" fontColor="white">{label}</Label>}
            <div className="radio">
                <div className="radio-items">
                    {children.map((child, index) => {
                        const localVariables = {
                            "--radio-item-index": index,
                        } as CustomCss;
                        return (
                            <div className="radio-item-wrapper" key={index} style={localVariables} onMouseDown={() => handleMouseDown(index)} onClick={() => handleClick(index)}>
                                <div className="radio-item">
                                    <input type="radio" className="radio-item-input" name={radioName} id={`${radioName}-${index}`} defaultChecked={index === selectedIndex} onChange={() => handleChange(index)} />
                                    <label htmlFor={`${radioName}-${index}`}>
                                        <div className={`radio-btn-wrapper ${className}`}>
                                            <div className="radio-btn-line"></div>
                                            <div className="radio-btn">
                                                <div className="radio-btn-top">
                                                    <div className="radio-btn-top-background"></div>
                                                    <div className="radio-btn-text">
                                                        <Label
                                                            fontSize="16px"
                                                        >{child.name}</Label>
                                                    </div>
                                                </div>
                                                <div className="radio-btn-side">
                                                    <div className="radio-btn-side-background"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            {children[selectedIndex].description && (
                <Label className="radio-description" textAlign="left" fontColor="#d0d1d4">
                    {children[selectedIndex].description ?? ""}
                </Label>
            )}
        </div>
    );
}

export default ButtonRadio;