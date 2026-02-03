import React from "react";
import './card-dashboard.css';
import NumberUtil from "@ord-core/utils/number.util";

interface CardProps {
    title: string;
    bigNumber?: number;
    smallNumber?: number;
    color: string;
}

const CardDashboard: React.FC<CardProps> = ({title, bigNumber, smallNumber, color}) => {
    return (
        <div className={`card ${color}`}>
            <div className={"title"}>{title}</div>
            <div className="big-number">{NumberUtil.formatNumber((bigNumber || 0))}
                {smallNumber != null && (<><>/</>
                    <span className="total-number">{NumberUtil.formatNumber(smallNumber)}</span></>)}
            </div>
        </div>
    );
};

export default CardDashboard;
