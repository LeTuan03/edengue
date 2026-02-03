import { SideNavInterface } from "@ord-core/model/side-nav.type";
import React from "react";
import { PERMISSION_APP } from "@ord-core/config/permissions";
import { DashboardIcon } from "@ord-components/icon/menu/DashboardIcon";
import { SettingIcon } from "@ord-components/icon/menu/SettingIcon";

export default [
    {
        path: '/dashboard',
        icon: <DashboardIcon />,
        title: 'menu.dashboard'},
    {
        icon: <SettingIcon />,
        title: 'menu.admin',
        children: [
            {
                path: '/admin/roles',
                permission: PERMISSION_APP.admin.role,
                title: 'menu.role'
            },
            {
                path: '/admin/users',
                permission: PERMISSION_APP.admin.user,
                title: 'menu.user'
            },
            {
                path: '/admin/setting',
                permission: PERMISSION_APP.admin.setting,
                title: 'menu.setting'
            },
        ]
    },
] as SideNavInterface[];
