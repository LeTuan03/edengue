import React, { useEffect, useState } from "react";
import '../epidemic-monitoring-style.css';
import DetailCase from "@pages/EpidemicMonitoring/DengueCase/DetailCase";
import AggregateCase from "@pages/EpidemicMonitoring/DengueCase/AggregateCase";
import { NormalCurve } from "@pages/EpidemicMonitoring/NormalCurve";
import { EnumNormalCurveDtoCurveType, UserTypeEnum } from "@api/my-shop/index.defs";
import DashboardDengueCaseMap from "@pages/EpidemicMonitoring/DengueCase/Dashboard/DashboardDengueCaseMap";
import { checkPermissionUser } from "@ord-core/utils/auth.utils";
import { useStore } from "@ord-store/index";
import { useTranslation } from "react-i18next";

const Index: React.FC = () => {
    const { sessionStore } = useStore()
    const { t } = useTranslation('detail-case');
    const tabs = [
        { name: "tab1BieuDo", show: true },
        { name: "tab2BaoCaoTongHop", show: true },
        { name: "tab3BaoCaoCaBenhChiTiet", show: checkPermissionUser(sessionStore.appSession, "EpidemicMonitoring.DengueCase.DetailCase") },
        { name: "tab4QuanLyDuongCongChuan", show: true }
    ];

    const visibleTabs = tabs.filter(tab => tab.show);
    const [activeTab, setActiveTab] = useState(sessionStore.user?.userType == UserTypeEnum.COMMUNE ?
        "tab2BaoCaoTongHop"
        : visibleTabs[0]?.name || "");

    // const tabs = [
    //     { name: "tab1BieuDo", show: true },
    //     { name: "tab2BaoCaoTongHop", show: true },
    //     { name: "tab3BaoCaoCaBenhChiTiet", show: true },
    //     { name: "tab4QuanLyDuongCongChuan", show: true }
    // ];

    // const visibleTabs = tabs.filter(tab => tab.show);
    // const buttonGroupTabs = visibleTabs.map(tab => ({
    //     name: t(tab.name)
    // }));

    // const defaultTabKey = visibleTabs[0]?.name || "";

    // const [activeTab, setActiveTab] = useState(defaultTabKey);
    return (
        <div style={{ padding: "0px" }}>
            {/* <ButtonGroup
                tabs={buttonGroupTabs}
                onTabChange={setActiveTab}
            /> */}
            <div className={'tab-disease'} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                {visibleTabs.map((tab) => (
                    <button
                        key={tab.name}
                        onClick={() => setActiveTab(tab.name)}
                        className={activeTab === tab.name ? "active" : ""}
                    >
                        {t(tab.name)}
                    </button>
                ))}
            </div>

            <div className={'div-disease-1'}>
                {activeTab === "tab1BieuDo" && <DashboardDengueCaseMap />}
                {activeTab === "tab2BaoCaoTongHop" && <AggregateCase />}
                {activeTab === "tab3BaoCaoCaBenhChiTiet" && <DetailCase />}
                {activeTab === "tab4QuanLyDuongCongChuan" &&
                    <NormalCurve curveType={EnumNormalCurveDtoCurveType.DengueCase} />}
            </div>
        </div>
    );
};

export default Index;
