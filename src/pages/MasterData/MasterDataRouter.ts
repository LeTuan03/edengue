import {OrdRouterItem} from "@ord-core/model/ordRouter.model";
import {lazy} from "react";
import {PERMISSION_APP} from "@ord-core/config/permissions";

export const MasterDataRouter: OrdRouterItem[] = [
    {
        path: '/master-data/country',
        lazyComponent: lazy(() => import('@pages/MasterData/Country')),
        permission: PERMISSION_APP.masterData.country
    },
    {
        path: '/master-data/country-state',
        lazyComponent: lazy(() => import('@pages/MasterData/CountryState')),
        permission: PERMISSION_APP.masterData.country
    },
    {
        path: '/master-data/country-state/import-excel',
        lazyComponent: lazy(() => import('@pages/MasterData/CountryState/ImportExcel')),
        permission: PERMISSION_APP.masterData.country
    },
    {
        path: '/master-data/region',
        lazyComponent: lazy(() => import('@pages/MasterData/Region')),
        permission: PERMISSION_APP.masterData.region
    },
    {
        path: '/master-data/province',
        lazyComponent: lazy(() => import('@pages/MasterData/Province')),
        permission: PERMISSION_APP.masterData.province
    },
    {
        path: '/master-data/district',
        lazyComponent: lazy(() => import('@pages/MasterData/District')),
        permission: PERMISSION_APP.masterData.district
    },
    {
        path: '/master-data/district/import-excel',
        lazyComponent: lazy(() => import('@pages/MasterData/District/ImportExcel')),
        permission: PERMISSION_APP.masterData.district
    },
    {
        path: '/master-data/ward',
        lazyComponent: lazy(() => import('@pages/MasterData/Ward')),
        permission: PERMISSION_APP.masterData.ward
    },
    {
        path: '/master-data/ward/import-excel',
        lazyComponent: lazy(() => import('@pages/MasterData/Ward/ImportExcel')),
        permission: PERMISSION_APP.masterData.ward
    },
    {
        path: '/master-data/hamlet',
        lazyComponent: lazy(() => import('@pages/MasterData/Hamlet')),
        permission: PERMISSION_APP.masterData.hamlet
    },
    {
        path: '/master-data/system-dictionary',
        lazyComponent: lazy(() => import('@pages/MasterData/SystemDictionary')),
        permission: PERMISSION_APP.masterData.systemDictionary
    },
    {
        path: '/master-data/question',
        lazyComponent: lazy(() => import('@pages/MasterData/Question')),
        permission: PERMISSION_APP.masterData.question
    },
]
