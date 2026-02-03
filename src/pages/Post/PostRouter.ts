import {OrdRouterItem} from "@ord-core/model/ordRouter.model";
import {lazy} from "react";
import {PERMISSION_APP} from "@ord-core/config/permissions";

export const PostRouter: OrdRouterItem[] = [
    {
        path: '/portal/category',
        lazyComponent: lazy(() => import('@pages/Post/Category')),
        permission: PERMISSION_APP.portal.category
    },
    {
        path: '/portal/post',
        lazyComponent: lazy(() => import('@pages/Post/Post')),
        permission: PERMISSION_APP.portal.post
    },
        {
        path: '/portal/post-report',
        lazyComponent: lazy(() => import('@pages/Post/PostReport')),
        permission: PERMISSION_APP.portal.postReport
    },
    {
        path: '/portal/project',
        lazyComponent: lazy(() => import('@pages/Post/Project')),
        permission: PERMISSION_APP.portal.project
    },
    {
        path: '/portal/link-page',
        lazyComponent: lazy(() => import('@pages/Post/LinkPage')),
        permission: PERMISSION_APP.portal.linkPage
    },
    {
        path: '/portal/resource',
        lazyComponent: lazy(() => import('@pages/Post/Resource')),
        permission: PERMISSION_APP.portal.resource
    },
    {
        path: '/portal/file',
        lazyComponent: lazy(() => import('@pages/Post/File')),
        permission: PERMISSION_APP.portal.file+ ".GetPaged",
    },
]
