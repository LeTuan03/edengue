import {lazy} from 'react';
import {OrdRouterItem} from "@ord-core/model/ordRouter.model";

export const authRoutes: OrdRouterItem[] = [
    {
        path: 'login',
        lazyComponent: lazy(() => import('@pages/Auth/Login')),
    },
    {
        path: 'forget-password',
        lazyComponent: lazy(() => import('@pages/Auth/ForgetPassword')),
    },
    {
        path: 'change-password/:key',
        lazyComponent: lazy(() => import('@pages/Auth/ChangePassword')),
    },
];
