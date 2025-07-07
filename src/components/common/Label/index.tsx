import { Props } from "@/components/props";
import { createClassName } from "@/utils/create-class-name";
import "./label.scss";
import { CSSProperties } from "react";

interface LabelProps extends Omit<Props, "ref"> {
    children: string;
    fontSize?: string;
    fontColor?: string;
    fontType?: "regular" | "ten";
    bold?: "yes" | "no";
    textAlign?: CSSProperties["textAlign"];
    ref?: React.Ref<HTMLDivElement>;
}

type CustomCSS = React.CSSProperties & { [key: `--${string}`]: string };

const Label = ({
    children,
    className,
    style,
    id,
    ref,
    fontSize,
    fontColor,
    fontType = "regular",
    bold = "no",
    textAlign = "center",
}: LabelProps) => {
    const labelStyle: CustomCSS = {
        "--label-font-size": fontSize ?? "16px",
        "--label-font-type": fontType,
        fontFamily: fontType === "ten" ? "Minecraft-Ten" : "Minecraft-Regular",
    }
    if (fontColor) {
        labelStyle.color = fontColor;
    }
    if (fontSize) {
        labelStyle.fontSize = fontSize;
    }

    return (
        <span
            ref={ref}
            className={createClassName(className, "label")}
            style={{
                ...style,
                ...labelStyle,
            }}
            id={id}
        >
            <span className="label-size">
                {children}
            </span>
            <span className="label-text" style={{ transform: fontType === "regular" ? `translate(2px, calc(var(--label-font-size) * 3 / 8))` : "", textAlign }}>
                {children}
            </span>
            {bold === "yes" && <span className="label-text" style={{ transform: fontType === "regular" ? `translate(3px, calc(var(--label-font-size) * 3 / 8))` : "translateX(1px)", textAlign }}>
                {children}
            </span>}
        </span>
    );
}

export default Label;