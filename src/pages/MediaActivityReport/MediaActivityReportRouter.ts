import { OrdRouterItem } from "@ord-core/model/ordRouter.model";
import { lazy } from "react";
import { PERMISSION_APP } from "@ord-core/config/permissions";

export const MediaActivityReportRouter: OrdRouterItem[] = [
    {
        path: '/media-management/campaign',
        lazyComponent: lazy(() => import('@pages/MediaActivityReport/MediaActivityReport')),
        permission: PERMISSION_APP.activityMonitoring.mediaCampaignManagement
    },
    {

        path: '/media-management/wide-scale-outbreak-record',
        lazyComponent: lazy(() => import('@pages/MediaActivityReport/OutBreakReport')),
        permission:  PERMISSION_APP.activityMonitoring.wideScaleOutbreakRecord,
    },
    {

        path: '/media-management/larval-control-campaign-record',
        lazyComponent: lazy(() => import('@pages/MediaActivityReport/LarvaeReport')),
        permission: PERMISSION_APP.activityMonitoring.larvalControlCampaignRecord,
    },



]
