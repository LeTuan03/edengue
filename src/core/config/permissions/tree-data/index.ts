import { OrdPermissionTreeDataNode } from "@ord-core/config/permissions/tree-data/permission.tree.data";
import { PERMISSION_APP } from "@ord-core/config/permissions";
import { CRUD_ACTIONS } from "../const";

export type PermissionTreeDataNode = {
    name?: string;
    groupName?: string;
    items?: OrdPermissionTreeDataNode[]
}

export const PERMISSION_TREE: PermissionTreeDataNode[] = [
    {
        name: 'DashboardTenant',
    },
    {
        groupName: 'group-system',
        items: [
            {
                name: PERMISSION_APP.admin.role,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.admin.user,
                actions: ['GetPaged', 'Create', 'Update', 'Remove', 'ResetPassword']
            },
        ]
    }
]
