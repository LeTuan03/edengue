import SessionStore from './sessionStore';
import { createContext, useContext } from "react";
import UserListStore from "@ord-store/admin/userListStore";
import UiStore from "@ord-store/uiStore";
import SelectDataSourceStore from "@ord-store/selectDataSourceStore";
import EntityModalStore from "@ord-store/entityModalStore";
import RoleListStore from "@ord-store/admin/roleListStore";
import SettingListStore from "@ord-store/admin/settingListStore";
import CountryStore from "@ord-store/masterData/contryStore";
import CountryStateStore from "@ord-store/masterData/contryStateStore";
import DistrictStore from "@ord-store/masterData/districtStore";
import WardStore from "@ord-store/masterData/wardStore";
import PackageStore from "@ord-store/masterData/packageStore";
import { dashboardStorePart } from "@ord-store/Dashboard";
import HostRoleListStore from "@ord-store/hostAdmin/hostRoleListStore";
import HostUserListStore from "@ord-store/hostAdmin/hostUserListStore";
import NotificationStore from './System/notificationStore';
import SystemPasswordBlackListStore from './System/systemPasswordBlackListStore';
import DetailCaseStore from './EpidemicMonitoring/detailCaseStore';
import ProvinceStore from './masterData/provinceStore';
import HamletStore from './masterData/hamletStore';
import ReportCaseSummaryStore from './EpidemicMonitoring/reportCaseSummaryStore';
import ReportCaseSummaryReportStore from './EpidemicMonitoring/reportCaseSummaryReportStore';
import NormalCurveStore from "@ord-store/EpidemicMonitoring/normalCurveStore";
import aggregateOutbreakStore from './EpidemicMonitoring/aggregateOutbreakStore';
import ReportOutbreakSummaryStore from './EpidemicMonitoring/reportOutbreakSummaryStore';
import ReportOutbreakSummaryReportStore from './EpidemicMonitoring/reportOutbreakSummaryReportStore';
import ReportLargeScaleSummaryStore from './EpidemicMonitoring/reportLargeScaleSummaryStore';
import ReportLargeScaleSummaryReportStore from './EpidemicMonitoring/reportLargeScaleSummaryReportStore';
import OutbreakStore from "./EpidemicMonitoring/listOutbreakStore";
import SystemDictionaryStore from "@ord-store/masterData/systemDictionaryStore";
import ReportVectorSummaryStore from './EpidemicMonitoring/reportVectorSummaryStore';
import ReportVectorSummaryReportStore from './EpidemicMonitoring/reportVectorSummaryReportStore';
import ReportSprayingCampaignStore from './EpidemicMonitoring/reportSprayingCampaignStore';
import ReportSprayingCampaignReportStore from './EpidemicMonitoring/reportSprayingCampaignReportStore';
import ReportLarvaeCampaignStore from './EpidemicMonitoring/reportLarvaeCampaignStore';
import ReportLarvaeCampaignReportStore from './EpidemicMonitoring/reportLarvaeCampaignReportStore';
import ReportTestSampleStore from "@ord-store/EpidemicMonitoring/reportTestSampleStore";
import ReportTestSampleReportStore from "@ord-store/EpidemicMonitoring/reportTestSampleReportStore";
import MediaActivityReportStore from './EpidemicMonitoring/mediaActivityReportStore';
import PostStore from './Post/postStore';
import PostCategoryStore from './Post/postCategoryStore';
import FeedbackStore from './Post/feedbackStore';
import RiskAssessmentAnswerStore from './EpidemicMonitoring/riskAssessmentAnswerStore';
import RiskAssessmentQuestionStore from './EpidemicMonitoring/riskAssessmentQuestionStore';
import ProjectInformationStore from "./Post/projectInformationStore";
import LinkPageStore from "@ord-store/Post/linkPageStore";
import UserSettingStore from './hostAdmin/userSettingStore';
import UserLogStore from './hostAdmin/userLogStore';
import SystemNotificationsStore from './admin/systemNotificationsStore';
import SystemNotificationsReadStore from './admin/systemNotificationsReadStore';
import PublicUserStore from './admin/publicUserStore';
import ActivityMonitoringReportStore from './EpidemicMonitoring/activityMonitoringStore';
import LarvaeReportStore from './EpidemicMonitoring/larveaReportStore';
import OutbreakReportStore from './EpidemicMonitoring/reportOutbreakStore';
import ActivityMonitoringNotInterveneStore from './EpidemicMonitoring/activityMonitoringNotInterveneStore';
import RegionStore from './masterData/regionStore';
import ReloadNotiStore from './reloadNotiStore';
import PostReportStore from './Post/postReportStore';
import LarvaeSurveyHouseholdStore from './EpidemicMonitoring/reportLarvaeSurveyHouseholdStore';


export const rootStore = {
    sessionStore: new SessionStore(),
    userListStore: new UserListStore(),
    hostUserListStore: new HostUserListStore(),
    hostRoleStore: new HostRoleListStore(),
    roleListStore: new RoleListStore(),
    settingStore: new SettingListStore(),
    countryStore: new CountryStore(),
    countryStateStore: new CountryStateStore(),
    regionStore:new RegionStore,
    provinceStore: new ProvinceStore(),
    districtStore: new DistrictStore(),
    wardStore: new WardStore(),
    hamletStore: new HamletStore(),
    uiStore: new UiStore(),
    selectDataSourceStore: new SelectDataSourceStore(),
    entityModalStore: new EntityModalStore(),
    ...dashboardStorePart,
    packageStore: new PackageStore(),
    notificationStore: new NotificationStore(),
    systemPasswordBlackListStore: new SystemPasswordBlackListStore(),
    detailCaseStore: new DetailCaseStore(),
    reportCaseSummaryStore: new ReportCaseSummaryStore(),
    reportCaseSummaryReportStore: new ReportCaseSummaryReportStore(),
    outbreakStore: new OutbreakStore(),
    normalCurveStore: new NormalCurveStore(),
    aggregateOutbreakStore: new aggregateOutbreakStore(),
    reportOutbreakSummaryStore: new ReportOutbreakSummaryStore(),
    reportOutbreakSummaryReportStore: new ReportOutbreakSummaryReportStore(),
    reportLargeScaleSummaryStore: new ReportLargeScaleSummaryStore(),
    reportLargeScaleSummaryReportStore: new ReportLargeScaleSummaryReportStore(),
    reportVectorSummaryStore: new ReportVectorSummaryStore(),
    reportVectorSummaryReportStore: new ReportVectorSummaryReportStore(),
    reportSprayingCampaignStore: new ReportSprayingCampaignStore(),
    reportSprayingCampaignReportStore: new ReportSprayingCampaignReportStore(),
    reportLarvaeCampaignStore: new ReportLarvaeCampaignStore(),
    reportLarvaeSurveyHouseholdStore: new  LarvaeSurveyHouseholdStore(),
    reportLarvaeCampaignReportStore: new ReportLarvaeCampaignReportStore(),
    reportTestSampleStore: new ReportTestSampleStore(),
    reportTestSampleReportStore: new ReportTestSampleReportStore(),
    systemDictionaryStore: new SystemDictionaryStore(),
    mediaActivityReportStore: new MediaActivityReportStore(),
    larvaeReportStore: new LarvaeReportStore(),
    outbreakReportStore: new OutbreakReportStore(),
    postStore: new PostStore(),
    postReportStore: new PostReportStore(),
    postCategoryStore: new PostCategoryStore(),
    projectInformationStore: new ProjectInformationStore(),
    feedbackStore: new FeedbackStore(),
    linkPageStore: new LinkPageStore(),
    riskAssessmentAnswerStore: new RiskAssessmentAnswerStore(),
    riskAssessmentQuestionStore: new RiskAssessmentQuestionStore(),
    userSettingStore: new UserSettingStore(),
    userLogStore: new UserLogStore(),
    systemNotificationsStore: new SystemNotificationsStore(),
    systemNotificationsReadStore: new SystemNotificationsReadStore(),
    publicUserStore: new PublicUserStore(),
    activityMonitoringReportStore: new ActivityMonitoringReportStore(),
    activityMonitoringNotInterveneStore: new ActivityMonitoringNotInterveneStore(),
    reloadNotiStore: new ReloadNotiStore()
};
export type TRootStore = typeof rootStore;
const RootStoreContext = createContext<null | TRootStore>(null);


// Tạo ra provider để cung cấp store cho toàn bộ app
// dung trong file index.ts.tsx
export const Provider = RootStoreContext.Provider;

/** tra lai store, chi dung o function component */
export function useStore() {
    /** store này sẽ chứa toàn bộ data */
    const store = useContext(RootStoreContext);
    if (store === null) {
        throw new Error("Store cannot be null, please add a context provider");
    }
    return store;
}
