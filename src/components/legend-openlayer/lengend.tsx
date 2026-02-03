import React from "react";
import './lengend.css'

export interface LegendItem {
    color: string;
    label: string;
}

interface LegendProps {
    legendTitle: string;
    legendData: LegendItem[];
    legendWidth?: number;
}

const LegendOpenLayer:  React.FC<LegendProps> = ({ legendTitle, legendData, legendWidth }) => {
    return (
        <div
          className={"legend-body"}
        >
            <div className="legend">
                <div className="legend-title"
                     style={{fontWeight: "bold", textAlign: "center", marginBottom: "5px"}}>{legendTitle}</div>
                {legendData.map((item: any, index: number) => (
                    <div key={index} className="legend-item"
                         style={{display: "flex", alignItems: "center", margin: "3px 0", fontSize: "12px"}}>
                        <span className="legend-color" style={{
                            backgroundColor: item.color,
                            width: "15px",
                            height: "10px",
                            display: "inline-block",
                            marginRight: "5px",
                            border: "1px solid #ccc"
                        }}></span>
                        {item.label}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LegendOpenLayer;
