import { useEffect, useId, useRef, useState } from "react";
import clickSound from "@/assets/audios/click.wav";
import "./image-input.scss";
import { useAudio } from "@/contexts/audio-context";

interface ImageInputProps {
    defaultImage: string;
    className?: string;
    onChange?: (imagePath: string) => void;
}

const ImageInput = ({
    defaultImage,
    className = "",
    onChange
}: ImageInputProps) => {
    const id = useId();
    const { playSound, isReady } = useAudio();

    const handleMouseDown = () => {
        if (isReady) {
            playSound(clickSound);
        }
    };

    // const handleChange = (eventData: React.ChangeEvent<HTMLInputElement>) => {
    //     const file = eventData.target.files?.[0];
    //     if (file) {
    //         const reader = new FileReader();
    //         reader.onloadend = () => {
    //             if (onChange) {
    //                 onChange(reader.result as string);
    //             }
    //         };
    //         reader.readAsDataURL(file);
    //     }
    // }

    const handleClick = async () => {
        try {
            // preload를 통해 노출된 API를 호출하고 결과를 기다립니다.
            const filePath = await window.electronAPI.openFile([
                "png",
                "jpg"
            ]);
            if (filePath) {
                const imageBase64 = await window.electronAPI.imageToBase64(filePath);
                if (imageBase64) {
                    onChange?.(imageBase64);
                }
            } else {
                console.error("파일을 선택하지 않았거나 읽을 수 없습니다.");
            }
        } catch (error) {
            console.error("파일 열기 중 오류 발생:", error);
        }
    }

    return (
        <div className={`image-input-wrapper ${className}`} onMouseDown={handleMouseDown} onClick={handleClick}>
            <div>
                <img src={defaultImage} alt="" className="image-input-banner"/>
                <div className="image-input-banner-shadow"></div>
            </div>
            {/* <input 
                type="file"
                accept="image/*"
                className="image-input"
                onChange={handleChange}
                id={id}
            /> */}
        </div>
    )
}

export default ImageInput;