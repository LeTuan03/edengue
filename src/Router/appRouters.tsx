import {lazy} from 'react';
import {OrdRouterItem} from "@ord-core/model/ordRouter.model";
import {MasterDataRouter} from "@pages/MasterData/MasterDataRouter";
import {SystemRouter} from "@pages/System/SystemRouter";
import {HostAdminRouter} from "@pages/HostAdmin/HostAdminRouter";
import {EpidemicMonitoringRouter} from "@pages/EpidemicMonitoring/EpidemicMonitoringRouter";
import {EarlyForecastInformationRouter} from "@pages/EarlyForecastInformation/EarlyForecastInformationRouter";
import { MediaActivityReportRouter } from '@pages/MediaActivityReport/MediaActivityReportRouter';
import { PostRouter } from '@pages/Post/PostRouter';
import { RiskAssessmentRouter } from '@pages/RiskAssessment/RiskAssessmentRouter';

export const appRouters: OrdRouterItem[] = [
    {
        path: '/',
        index: true,
        lazyComponent: lazy(() => import('@pages/Dashboard')),
    },
    {
        path:'dashboard',
        lazyComponent: lazy(() => import('@pages/Dashboard')),
    },
    ...HostAdminRouter,
    ...MasterDataRouter,
    ...SystemRouter,
    ...EpidemicMonitoringRouter,
    ...EarlyForecastInformationRouter,
    ...MediaActivityReportRouter,
    ...PostRouter,
    ...RiskAssessmentRouter
]
