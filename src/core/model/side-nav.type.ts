import React from "react";

export type UserMenuType = 'all' | 'admin-host' | 'admin-tenant' | 'shop';

export interface SideNavInterface {
    path?: string;
    title: string;
    icon?: React.ReactNode;
    permission?: string;
    isLeaf?: boolean;
    children?: SideNavInterface[];
    parentName?: string;
    key?: string;
    label?: React.ReactNode;
    menuType?: UserMenuType;
}

