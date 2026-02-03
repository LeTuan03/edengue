import {OrdRouterItem} from "@ord-core/model/ordRouter.model";
import {lazy} from "react";
import {PERMISSION_APP} from "@ord-core/config/permissions";

export const RiskAssessmentRouter: OrdRouterItem[] = [
    {
        path: '/media-management/answer',
        lazyComponent: lazy(() => import('@pages/RiskAssessment/Answer')),
        permission: PERMISSION_APP.activityMonitoring.answer
    },
    {
        path: '/media-management/feedback',
        lazyComponent: lazy(() => import('@pages/RiskAssessment/Feedback')),
        permission: PERMISSION_APP.activityMonitoring.feedback
    },
]
