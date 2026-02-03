import React, { useState } from "react";
import ListSpraying from "./ListSpraying";
import { useStore } from "@ord-store/index";
import { UserTypeEnum } from "@api/my-shop/index.defs";
import ListSprayingDetail from "./ListSprayingDetail";
import { useTranslation } from "react-i18next";

const SprayingCampaign: React.FC = () => {
    const {t} = useTranslation('spraying-campaign');
    const tabs = [
        { id: 0, name: "tab1DanhSachBaoCao" },
        { id: 1, name: "tab2BaoCao" }
    ];
    const { sessionStore } = useStore()
    const [activeTab, setActiveTab] = useState(0);
    return (
        <div>
            {sessionStore.user?.userType != UserTypeEnum.COMMUNE ?
                <>
                    <div className={"tab-content"}>
                        <div className={'tab-aggregate'}>
                            {tabs.map((tab, index) => (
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
                        {activeTab === 0 && <ListSpraying></ListSpraying>}
                        {activeTab === 1 && <ListSprayingDetail></ListSprayingDetail>}
                    </div>
                </>
                : <>
                    <ListSpraying></ListSpraying>
                </>}
        </div>
    );
};
export default (SprayingCampaign);

