import { useCallback, useEffect, useId, useRef, useState } from "react";
import "./text-box.scss";
import { Props } from "@/components/props";
import Label from "@/components/common/Label";

interface TextBoxProps extends Props {
    children?: string;
    value: string;
    placeholder?: string;
    maxLength?: number;
    onChange: (value: string) => void;
}

const TextBox = ({
    children,
    className = "",
    value,
    onChange,
    placeholder,
    maxLength = Infinity
}: TextBoxProps) => {
    // const [currentValue, setValue] = useState(value ?? "");
    const [caretLeft, setCaretLeft] = useState(0);
    const [ key, setKey ] = useState(0);

    const inputRef = useRef<HTMLInputElement>(null);
    const rulerRef = useRef<HTMLSpanElement>(null);

    const id = useId();

    // --- 이 함수를 수정합니다 ---
    const updateCaretPosition = useCallback(() => {
        if (!inputRef.current || !rulerRef.current) return;
        
        const input = inputRef.current;

        // 1. 커서의 절대 위치 계산 (텍스트 시작점 기준)
        const cursorPosition = input.selectionStart || 0;
        const textBeforeCursor = value.substring(0, cursorPosition);
        rulerRef.current.textContent = textBeforeCursor;
        const absoluteCaretLeft = rulerRef.current.offsetWidth;

        // 2. input의 보이는 영역 너비와 현재 스크롤 위치 가져오기
        const inputWidth = input.clientWidth;
        const currentScrollLeft = input.scrollLeft;

        // 3. 커서가 보이는 영역을 벗어났는지 확인하고 input의 스크롤 위치 강제 조정
        // 커서가 오른쪽으로 벗어난 경우
        if (absoluteCaretLeft > currentScrollLeft + inputWidth) {
            input.scrollLeft = absoluteCaretLeft - inputWidth;
        }
        // 커서가 왼쪽으로 벗어난 경우
        if (absoluteCaretLeft < currentScrollLeft) {
            input.scrollLeft = absoluteCaretLeft;
        }

        // 4. 최종적으로 화면에 표시될 가짜 커서의 위치 계산
        // (절대 위치 - 현재 스크롤된 거리)
        const visualCaretLeft = absoluteCaretLeft - input.scrollLeft;
        
        setKey(prevKey => prevKey + 1);
        setCaretLeft(visualCaretLeft);

    }, [value]);

    // input 값이 변경될 때마다 커서 위치를 업데이트합니다.
    useEffect(() => {
        updateCaretPosition();
    }, [value, updateCaretPosition]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value.length > maxLength) {
            e.target.value = e.target.value.slice(0, maxLength);
        }
        onChange(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        // 방향키, Home, End 키 등 텍스트 값은 변경하지 않고 커서 위치만 바꾸는 키들을 확인합니다.
        if (
            e.key === 'ArrowLeft' ||
            e.key === 'ArrowRight' ||
            e.key === 'ArrowUp' ||
            e.key === 'ArrowDown' ||
            e.key === 'Home' ||
            e.key === 'End'
        ) {
            // 이 키들에 대해서만 setTimeout으로 커서 위치를 업데이트합니다.
            setTimeout(updateCaretPosition, 0);
        }
    };

    return (
        <div className={`text-box-wrapper ${className}`}>
            {children && <Label className="text-box-label" fontColor="#ffffff" fontSize="16px">{children}</Label>}
            <div className="text-box-input-wrapper">
                {/* <input
                    type="text"
                    className="text-box"
                    placeholder={placeholder}
                    defaultValue={value}
                    ref={inputRef}
                    onChange={handleChange}
                    onClick={updateCaretPosition}
                    onKeyDown={updateCaretPosition}
                /> */}
                <label className="text-box" htmlFor={id}>
                    <input
                        type="text"
                        className="text-box-input"
                        id={id}
                        placeholder={placeholder}
                        value={value}
                        ref={inputRef}
                        onChange={handleChange}
                        onClick={updateCaretPosition}
                        onKeyDown={handleKeyDown}
                    />
                    <div key={key} className="text-box-fake-caret" style={{ left: `${caretLeft + 16}px` }}>
                        <div className="text-box-fake-caret-front"></div>
                        <div className="text-box-fake-caret-back"></div>
                    </div>
                    <span className="text-ruler" ref={rulerRef}></span>
                </label>
            </div>
        </div>
    );
}

export default TextBox;