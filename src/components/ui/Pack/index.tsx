import { Props } from "@/components/props";

import "./pack.scss";
import { useState } from "react";
import Label from "@/components/common/Label";
import { useAudio } from "@/contexts/audio-context";
import clickSound from "@/assets/audios/click.wav";
import jsLogo from "@/assets/images/js.svg";
import tsLogo from "@/assets/images/ts.svg";

interface PackProps extends Props {
    packName: string;
    packImageDataUrl: string;
    createdAt: number;
    onClick?: (packName: string) => void;
    languageType?: number; // 0: JavaScript, 1: TypeScript
}

export const Pack = (props: PackProps) => {
    const {
        packName,
        packImageDataUrl,
        createdAt,
        languageType,
    } = props;
    const { playSound, isReady } = useAudio();

    const handleClick = () => {
        if (isReady) {
            playSound(clickSound);
        }
    }
    
    const date = new Date(createdAt);

    return (
        <div className="pack" onClick={() => {
            if (props.onClick) {
                props.onClick(packName);
            }
            handleClick();
        }}>
            <img
                className="pack-image"
                src={packImageDataUrl}
                alt={packName}
                >
            </img>
            <div className="pack-logos">
                {languageType !== undefined && <img className="pack-sticker" src={languageType === 0 ? jsLogo : tsLogo} alt="" width="48px"/>}
            </div>
            <div
                className="pack-info"
            >
                <Label
                    className="pack-name"
                    textAlign="left"
                    fontColor="#fff"
                >
                    {packName.length > 10 ? `${packName.slice(0, 10)}...` : packName}
                </Label>
                <Label 
                    className="pack-created-at"
                    textAlign="left"
                    fontColor="#9e9fa1"
                    fontSize="14px"
                >
                    {`${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}/${date.getFullYear().toString().slice(2)}`}
                </Label>
            </div>
        </div>
    )
}