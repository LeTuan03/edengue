import React, {useState} from "react";
import '../epidemic-monitoring-style.css';
import TestSample from "./Test";
import { useTranslation } from "react-i18next";

const Index: React.FC = () => {
    const { t } = useTranslation('test-sample');
    const tabs = ['tab1XetNghiem'];
    const [activeTab, setActiveTab] = useState(tabs[0]);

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
                {activeTab === "tab1XetNghiem" && <TestSample/>}
            </div>
        </div>
    );
};

export default Index;
