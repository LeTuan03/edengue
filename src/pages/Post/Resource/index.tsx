import React, { useEffect, useState } from "react";
import "ol/ol.css";
import '../epidemic-monitoring-style.css';

import ListReports from "./ListReports";
import ListIntervene from "./ListIntervene";
import { useTranslation } from "react-i18next";
import { PageTopTitleAndAction } from "@ord-components/common/page/PageTopTitleAndAction";

const ActivityMonitoring = () => {
    const { t } = useTranslation('activity-monitoring-intervention');
    const tabs = ["tab1Report", "tab2InterveneOutbreak"];
    const [activeTab, setActiveTab] = useState(tabs[0]);

    return (
        <>
            <PageTopTitleAndAction>
            </PageTopTitleAndAction>
            <div className={"tab-content"}>
                <div className={'tab-aggregate'}>
                    {tabs.map((tab, index) => (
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
            <div className={'div-disease-1'}>
                {activeTab === "tab1Report" && <ListReports />}
                {activeTab === "tab2InterveneOutbreak" && <ListIntervene />}
            </div>
        </>
    )
};

export default ActivityMonitoring;
