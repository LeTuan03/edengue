import React, {useEffect, useState} from "react";
import '../epidemic-monitoring-style.css';
import ListOutbreak from "@pages/EpidemicMonitoring/Outbreak/ListOutbreak";
import AggregateOutbreak from "@pages/EpidemicMonitoring/Outbreak/AggregateOutbreak";
import DashboardOutbreakMap from "@pages/EpidemicMonitoring/Outbreak/Dashboard/DashboardOutbreakMap";
import {checkPermissionUser} from "@ord-core/utils/auth.utils";
import {useStore} from "@ord-store/index";
import { useTranslation } from "react-i18next";

const Index: React.FC = () => {
    const { sessionStore } = useStore();
    const {t} = useTranslation('outbreak');
    const tabs = [
        { name: "tab1BieuDo", permission: "ActivityMonitoring.Outbreak.GetPaged" },
        { name: "tab2BaoCaoODich", permission: "ActivityMonitoring.Outbreak.GetPaged" },
        { name: "tab3KhaiThacODich", permission: "ActivityMonitoring.Outbreak.Outbreak" },
    ];

    const visibleTabs = tabs.filter(tab => checkPermissionUser(sessionStore.appSession, tab.permission));

    const [activeTab, setActiveTab] = useState(visibleTabs[0]?.name || "");
    useEffect(() => {
        if (!visibleTabs.find(tab => tab.name === activeTab)) {
            setActiveTab(visibleTabs[0]?.name || "");
        }
    }, [visibleTabs, activeTab]);

    return (
        <div style={{ padding: "0px" }}>
            <div className={'tab-disease'} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                {visibleTabs.map(tab => (
                    <button
                        key={tab.name}
                        onClick={() => setActiveTab(tab.name)}
                        className={activeTab === tab.name ? "active" : ""}
                        style={{
                            cursor: "pointer",
                            // background: activeTab === tab.name ? "#f5f5f5" : "#ffffff",
                        }}
                    >
                        {t(tab.name)}
                    </button>
                ))}
            </div>

            <div className={'div-disease-1'}>
                {activeTab === "tab1BieuDo" && <DashboardOutbreakMap />}
                {activeTab === "tab2BaoCaoODich" && <AggregateOutbreak />}
                {activeTab === "tab3KhaiThacODich" && <ListOutbreak />}
            </div>
        </div>
    );
};

export default Index;
