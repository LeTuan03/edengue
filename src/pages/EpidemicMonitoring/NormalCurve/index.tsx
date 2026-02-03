import React, { useState } from "react";
import { EnumNormalCurveDtoCurveType, TypeReportEnum } from "@api/my-shop/index.defs";
import { ListNormalCurve } from "@pages/EpidemicMonitoring/NormalCurve/ListNormalCurve";
import { useTranslation } from "react-i18next";

export const NormalCurve = (props:
    {
        curveType: EnumNormalCurveDtoCurveType,
    }) => {
    const { t } = useTranslation('normal-curve');
    const tabs = ["tab1Week", "tab2Month"];

    const [activeTab, setActiveTab] = useState(tabs[0]);
    return (
        <>
            <div className={"tab-content"}>
                <div className={'tab-aggregate'}>
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={activeTab === tab ? "active" : ""}
                            style={{
                                cursor: "pointer",
                                background: activeTab === tab ? "#f5f5f5" : "#ffffff",
                            }}
                        >
                            {t(tab)}
                        </button>
                    ))}
                </div>
            </div>

            <div className={'div-aggregate-1'}>
                {activeTab === "tab1Week" &&
                    <ListNormalCurve curveTypeReport={TypeReportEnum.WEEK}
                        curveType={props.curveType} />}
                {activeTab === "tab2Month" &&
                    <ListNormalCurve curveTypeReport={TypeReportEnum.MONTH}
                        curveType={props.curveType} />}
            </div>
        </>
    );
}

