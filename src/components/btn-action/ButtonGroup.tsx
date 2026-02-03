import React, { useState } from "react";

const COLOR: Record<number, string> = {
    0: "#FF6B35",
    1: "#1E90FF",
    2: "#FFD700",
    3: "#DC143C",
}

type Tab = {
    name: string;
}

type Props = {
    tabs: Tab[];
    onTabChange?: (tabName: string) => void;
}

export const ButtonGroup: React.FC<Props> = ({ tabs, onTabChange }) => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const handleTabClick = (tabName: string, index: number) => {
        setSelectedIndex(index)
        if (onTabChange) {
            onTabChange(tabName);
        }
    };

    return (
        <div className="bg-gray-100 p-4">
            <div className="flex items-center h-16 relative overflow-hidden">
                {tabs.map((tab, index) => {
                    const isSelected = selectedIndex === index;
                    return (
                        <button
                            key={tab.name}
                            onClick={() => handleTabClick(tab.name, index)}
                            className="relative h-12 flex-1 cursor-pointer border-0 bg-transparent p-0 flex items-center"
                            style={{
                                zIndex: index === 0 ? 10 : tabs.length - index,
                                marginRight: index === tabs.length - 1 ? 0 : "-40px",
                                borderRadius: "8px",
                            }}
                        >
                            <div
                                className="absolute inset-0 mx-5 transition-all duration-300 "
                                style={{
                                    background: isSelected ? "#fff" : COLOR[index],
                                    borderRadius: "8px",
                                    transform: "skew(40deg)",
                                }}
                            />
                            {index === tabs.length - 1 ? (
                                <div
                                    className="absolute top-0 bottom-0 right-0 w-[40px] transition-all duration-300 "
                                    style={{
                                        borderRadius: "8px",
                                        background: isSelected ? "#fff" : COLOR[index],
                                    }}
                                />
                            ) : (
                                <div
                                    className="absolute top-0 bottom-0 w-[40px] transition-all duration-300 "
                                    style={{
                                        borderRadius: "8px",
                                        background: isSelected ? "#fff" : COLOR[index],
                                    }}
                                />
                            )}
                            <span
                                className="relative px-6 font-semibold text-xl whitespace-nowrap flex-1 text-center"
                                style={{
                                    color: isSelected ? "#000" : "#fff",
                                    fontWeight: isSelected ? 700 : 600,
                                }}
                            >
                                {tab.name}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
