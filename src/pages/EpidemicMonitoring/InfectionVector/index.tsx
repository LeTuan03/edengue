import React, {useState} from "react";
import '../epidemic-monitoring-style.css';
import VectorAggregate from "@pages/EpidemicMonitoring/InfectionVector/VectorAggregate";
import {EnumNormalCurveDtoCurveType, TypeReportEnum} from "@api/my-shop/index.defs";
import DashboardInfectionVectorMap
    from "@pages/EpidemicMonitoring/InfectionVector/Dashboard/DashboardInfectionVectorMap";
import { ListNormalCurve } from "../NormalCurve/ListNormalCurve";
import { useTranslation } from "react-i18next";

const Index: React.FC = () => {
    const tabs = ["tab1BieuDo", "tab2Vecto", "tab5NormalCurve"];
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
                {activeTab === "tab1BieuDo" && <DashboardInfectionVectorMap/>}
                {activeTab === "tab2Vecto" && <VectorAggregate></VectorAggregate>}
                {/* {activeTab === "tab3Larvae" && <LarvaeEradication></LarvaeEradication>} */}
                {/* {activeTab === "tab4Spraying" && <SprayingCampaign/>} */}
                {activeTab === "tab5NormalCurve" &&
                    <ListNormalCurve curveTypeReport={TypeReportEnum.MONTH}
                                     curveType={EnumNormalCurveDtoCurveType.InfectionVector}/>}
            </div>
        </div>
    );
};

export default Index;
