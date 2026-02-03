import React, {useState} from "react";
import '../epidemic-monitoring-style.css';
import DashboardInfectionVectorMap
    from "@pages/EpidemicMonitoring/InfectionVector/Dashboard/DashboardInfectionVectorMap";
import { useTranslation } from "react-i18next";
import LarvaeEradication from "./LarvaeEradication";

const Index: React.FC = () => {
    const tabs = ["tab1BieuDo","tab3Larvae"];
    const [activeTab, setActiveTab] = useState(tabs[0]);
    const {t} = useTranslation('aggregate-infection-vector');
    return (
        <div style={{padding: "0px"}}>
            <div className={'tab-disease'} style={{display: "flex", gap: "10px", marginBottom: "10px"}}>
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={activeTab === tab ? "active" : ""}
                        style={{
                            cursor: "pointer",
                            // background: activeTab === tab ? "#f5f5f5" : "#ffffff",
                        }}
                    >
                        {t(tab)}
                    </button>
                ))}
            </div>

            <div className={'div-disease-1'}>
                {activeTab === "tab1BieuDo" && <DashboardInfectionVectorMap typeReport={2}/>}
                {activeTab === "tab3Larvae" && <LarvaeEradication></LarvaeEradication>}
            </div>
        </div>
    );
};

export default Index;
