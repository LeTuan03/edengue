import React, { useState } from "react";
import ListReport from "./ListReport";
import { useStore } from "@ord-store/index";
import { UserTypeEnum } from "@api/my-shop/index.defs";
import ListReportDetail from "./ListReportDetail";
import { useTranslation } from "react-i18next";

const AggregateCase: React.FC = () => { 
    const {t} = useTranslation('report-case-summary');
    const tabs = [
        { id: 0, name: "tab1" },
        { id: 1, name: "tab2" }
    ];
    const { sessionStore } = useStore()
    const [activeTab, setActiveTab] = useState(0);
    console.log(sessionStore.user?.userType);
    
    return (
        <div>
            {sessionStore.user?.userType != UserTypeEnum.COMMUNE ?
                <>
                    <div className={"tab-content"}>
                        <div className={'tab-aggregate'}>
                        {tabs.map((tab,index) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(index)}
                                className={activeTab === index ? "active" : ""}
                                style={{
                                    cursor: "pointer",
                                    background: activeTab === index ? "#f5f5f5" : "#ffffff",
                                }}
                            >
                                {t(tab.name)}
                                {/*{index === 1 && sessionStore.user?.userType == UserTypeEnum.DISTRICT && t('DistrictLine')}*/}
                                {index === 1 && sessionStore.user?.userType == UserTypeEnum.PROVINCE && t('ProvinceLine')}
                            </button>
                        ))}
                    </div>
                    </div>
                    
                    <div className={'div-aggregate-1'}>
                        {activeTab === 0 && <ListReport></ListReport>}
                        {activeTab === 1 &&
                            <ListReportDetail></ListReportDetail>}
                    </div>
                </>
                : <>
                    <ListReport></ListReport>
                </>}
        </div>
    );
};
export default (AggregateCase);

