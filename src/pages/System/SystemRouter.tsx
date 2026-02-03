import {OrdRouterItem} from "@ord-core/model/ordRouter.model";
import {lazy} from "react";

export const SystemRouter: OrdRouterItem[] = [
    {
        path: '/system/notification',
        lazyComponent: lazy(() => import('@pages/System/Notifications/Index')),
    },
]
