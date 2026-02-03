import {OrdRouterItem} from "@ord-core/model/ordRouter.model";
import {lazy} from "react";
import {PERMISSION_APP} from "@ord-core/config/permissions";

export const EpidemicMonitoringRouter: OrdRouterItem[] = [
    {
        path: '/epidemic-monitor/dengue-case',
        lazyComponent: lazy(() => import('@pages/EpidemicMonitoring/DengueCase')),
        permission: PERMISSION_APP.epidemicMonitoring.dengueCase + ".GetPaged"
    },
    {
        path: '/epidemic-monitor/outbreak',
        lazyComponent: lazy(() => import('@pages/EpidemicMonitoring/Outbreak')),
        permission: PERMISSION_APP.activityMonitoring.outbreak + ".GetPaged"
    },
    {
        path: '/epidemic-monitor/infection-vector',
        lazyComponent: lazy(() => import('@pages/EpidemicMonitoring/InfectionVector')),
        permission: PERMISSION_APP.epidemicMonitoring.infectionVector + ".GetPaged"
    },
    {
        path: '/epidemic-monitor/test-sample',
        lazyComponent: lazy(() => import('@pages/EpidemicMonitoring/TestSample')),
        permission: PERMISSION_APP.epidemicMonitoring.testSample + ".GetPaged"
    },
    {
        path: '/epidemic-monitor/spraying-campaign',
        lazyComponent: lazy(() => import('@pages/EpidemicMonitoring/SprayingCampaign')),
         permission: PERMISSION_APP.activityMonitoring.spraying + ".GetPaged"
    },
    {
        path: '/epidemic-monitor/larvae-campaign',
        lazyComponent: lazy(() => import('@pages/EpidemicMonitoring/LarvaeCampaign')),
         permission: PERMISSION_APP.activityMonitoring.larvae + ".GetPaged"
    },
     {
        path: '/epidemic-monitor/survey-household',
        lazyComponent: lazy(() => import('@pages/EpidemicMonitoring/LarvaeCampaign/LarvaeSurveyHousetion')),
         permission: PERMISSION_APP.activityMonitoring.household + ".GetPaged"
    },
]
