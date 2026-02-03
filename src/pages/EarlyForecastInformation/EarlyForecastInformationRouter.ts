import {OrdRouterItem} from "@ord-core/model/ordRouter.model";
import {lazy} from "react";
import {PERMISSION_APP} from "@ord-core/config/permissions";

export const EarlyForecastInformationRouter: OrdRouterItem[] = [
    {
        path: '/early-forecast-information/forecast-information',
        lazyComponent: lazy(() => import('@pages/EarlyForecastInformation/ForecastInformation')),
        permission: PERMISSION_APP.dashboard.earlyForecastInformation
    },
    {
        path: '/early-forecast-information/forecast-information-v2',
        lazyComponent: lazy(() => import('@pages/EarlyForecastInformation/ForecastInformationVts')),
        permission: PERMISSION_APP.dashboard.earlyForecastInformation
    },
]
