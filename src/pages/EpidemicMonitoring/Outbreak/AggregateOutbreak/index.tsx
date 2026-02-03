import React, {useState} from "react";
import {useStore} from "@ord-store/index";
import {UserTypeEnum} from "@api/my-shop/index.defs";

import ListReportAggregateOutbreak from "./ListReport";
import ListReportOutbreakDetail from "./ListReportDetail";
import { useTranslation } from "react-i18next";

const AggregateOutbreak: React.FC = () => {
    const {t} = useTranslation('outbreak');
    const tabs = [
        {id: 0, name: "tab1DanhSachBaoCao"},
        {id: 1, name: "tab2BaoCao"}
    ];
    const {sessionStore} = useStore()
    const [activeTab, setActiveTab] = useState(0);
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
                        {activeTab === 0 && <ListReportAggregateOutbreak></ListReportAggregateOutbreak>}
                        {activeTab === 1 &&
                            <ListReportOutbreakDetail></ListReportOutbreakDetail>}
                    </div>
                </>
                : <>
                    <ListReportAggregateOutbreak></ListReportAggregateOutbreak>
                </>}
        </div>
    );
}

export default AggregateOutbreak
