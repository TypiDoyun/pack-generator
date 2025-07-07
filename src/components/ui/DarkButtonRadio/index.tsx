import React, { useEffect, useId } from "react";
import "./dark-button-radio.scss";
import clickSound from "@/assets/audios/click.wav";
import { Props } from "@/components/props";
import { useAudio } from "@/contexts/audio-context";
import Label from "@/components/common/Label";

interface DarkButtonRadioProps extends Props {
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

const DarkButtonRadio = ({
    children,
    className = "",
    selectedIndex,
    label = "",
    width = "317px",
    height = "135px",
    onChange
}: DarkButtonRadioProps) => {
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
        "--btn-color": "#58585a",
        "--btn-text-color": "#f6f6f6",
        "--btn-active-color": "#313233",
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
        <div className={`dark-radio-wrapper ${className}`} style={variables}>
            {children && <Label className="dark-radio-label" textAlign="left" fontColor="white">{label}</Label>}
            <div className="dark-radio">
                <div className="dark-radio-items">
                    {children.map((child, index) => {
                        const localVariables = {
                            "--radio-item-index": index,
                        } as CustomCss;
                        return (
                            <div className="dark-radio-item-wrapper" key={index} style={localVariables} onMouseDown={() => handleMouseDown(index)} onClick={() => handleClick(index)}>
                                <div className="dark-radio-item">
                                    <input type="radio" className="dark-radio-item-input" name={radioName} id={`${radioName}-${index}`} defaultChecked={index === selectedIndex} onChange={() => handleChange(index)} />
                                    <label htmlFor={`${radioName}-${index}`}>
                                        <div className={`dark-radio-btn-wrapper ${className}`}>
                                            <div className="dark-radio-btn-line"></div>
                                            <div className="dark-radio-btn">
                                                <div className="dark-radio-btn-top">
                                                    <div className="dark-radio-btn-top-background"></div>
                                                    <div className="dark-radio-btn-text">
                                                        <Label>{child.name}</Label>
                                                    </div>
                                                </div>
                                                <div className="dark-radio-btn-side">
                                                    <div className="dark-radio-btn-side-background"></div>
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
                <Label className="dark-radio-description" textAlign="left" fontColor="#d0d1d4">
                    {children[selectedIndex].description ?? ""}
                </Label>
            )}
        </div>
    );
}

export default DarkButtonRadio;