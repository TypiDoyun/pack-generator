import React from "react";
import "./list-panel.scss";

export interface ListPanelProps {
    children: React.ReactNode;
    className?: string;
    visibilities?: boolean[];
}

const ListPanel = ({
    children,
    className,
    visibilities,
}: ListPanelProps) => {
    if (visibilities && React.Children.count(children) !== visibilities.length) {
        console.warn("The number of visibilities does not match the number of children.");
        return null;
    }
    return (
        <div className={`list-panel${className ? ` ${className}` : ""}`}>
            {React.Children.map(children, (child, index) => {
                const isVisible = !visibilities || visibilities[index] !== false;
                return (
                    <div className={`list-panel-item ${isVisible ? "visiable" : "hidden"}`} key={index}>
                        {child}
                    </div>
                )
            })}
        </div>
    )
}

export default ListPanel;