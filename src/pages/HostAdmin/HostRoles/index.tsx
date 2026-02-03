import React from "react";
import {useStore} from "@ord-store/index";
import {useTranslation} from "react-i18next";
import {RoleNS} from "@pages/HostAdmin/HostRoles/role.util";
import PermissionUtil from "@ord-core/config/permissions/permission.util";
import {PERMISSION_APP} from "@ord-core/config/permissions";
import TableUtil from "@ord-core/utils/table.util";
import {RoleDto} from "@api/my-shop/index.defs";
import {IsActivedColumn} from "@ord-components/table/columns/IsActivedColumn";
import OrdCrudPage, {IActionBtn} from "@ord-components/crud/OrdCrudPage";
import HostRoleCreateOrUpdateForm from "@pages/HostAdmin/HostRoles/CreateOrUpdateForm";
import {IsActiveStatusCounterGroup} from "@ord-components/crud/counter-list/IsActiveStatusCounterGroup";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";
import { RoleApiResourceService } from "@api/my-shop/RoleApiResourceService";

const HostRoles: React.FC = () => {
    const {hostRoleStore: mainStore, selectDataSourceStore} = useStore();
    const {t} = useTranslation(RoleNS);
    const policies = PermissionUtil.crudPermission(PERMISSION_APP.hostAdmin.role);
    const columns = TableUtil.getColumns<RoleDto>([
        {
            title: 'code',
            dataIndex: 'code',
            width: 200,
        },
        {
            title: 'name',
            dataIndex: 'name',
            width: 200,
        }, {
            title: 'description',
            dataIndex: 'description'
        },
        IsActivedColumn()
    ], {
        actions: [
            {
                title: 'view',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                },
                permission: PERMISSION_APP.hostAdmin.role
            },
            {
                title: 'edit',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                },
                permission: policies.createOrUpdate,
            },
            {
                title: 'remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                },
                permission: policies.remove
            }
        ],
        ns: mainStore.getNamespaceLocale()
    })

    const topActions: IActionBtn[] = [
        {
            title: 'addNew',
            permission: policies.create,
            onClick: () => {
                mainStore.openCreateModal();
            },
        },
    ];
    const onEntitySavedSuccess=() => {
        mainStore.searchFormRef?.setFieldValue('onSearchBeginning', Number(new Date()));
        selectDataSourceStore.clearByName('Role')
    }
    return (
        <>
            <OrdCrudPage stored={mainStore}
                         topActions={topActions}
                         columns={columns}
                         contentTopTable={<IsActiveStatusCounterGroup getCountApi={RoleApiResourceService.getCount} />}
                         searchForm={f => <SearchFilterText span={10}/>}
                         entityForm={f => <HostRoleCreateOrUpdateForm form={f}/>}
                         onEntitySavedSuccess={() => onEntitySavedSuccess()}
            ></OrdCrudPage>
        </>)
        ;
}
export default HostRoles;
