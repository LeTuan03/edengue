import {OrdRouterItem} from "@ord-core/model/ordRouter.model";
import {lazy} from "react";
import {PERMISSION_APP} from "@ord-core/config/permissions";

export const HostAdminRouter: OrdRouterItem[] = [
    {
        path: '/host/roles',
        lazyComponent: lazy(() => import('@pages/HostAdmin/HostRoles')),
        permission: PERMISSION_APP.hostAdmin.role
    },
    {
        path: '/host/users',
        lazyComponent: lazy(() => import('@pages/HostAdmin/HostUsers')),
        permission: PERMISSION_APP.hostAdmin.user
    },
    {
        path: '/host/user-setting',
        lazyComponent: lazy(() => import('@pages/HostAdmin/UserSetting')),
        permission: PERMISSION_APP.hostAdmin.hostSetting
    },
    {
        path: '/host/notifications',
        lazyComponent: lazy(() => import('@pages/HostAdmin/HostNotification')),
        permission: PERMISSION_APP.hostAdmin.notification
    },
    {
        path: '/user/notifications',
        lazyComponent: lazy(() => import('@pages/HostAdmin/UserNotification')),
        // permission: PERMISSION_APP.hostAdmin.notification
    },
    {
        path: '/host/user-log',
        lazyComponent: lazy(() => import('@pages/HostAdmin/UserLog')),
        permission: PERMISSION_APP.hostAdmin.userLog
    },
    {
        path: '/host/public-user',
        lazyComponent: lazy(() => import('@pages/HostAdmin/PublicUser')),
        permission: PERMISSION_APP.hostAdmin.publicUser
    },
]
