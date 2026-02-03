import React from "react";
import OrdCrudPage, {IActionBtn} from "@ord-components/crud/OrdCrudPage";
import {useStore} from "@ord-store/index";
import {TableColumnsType} from "antd";
import TableUtil from "@ord-core/utils/table.util";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";
import {CountryCreateOrUpdateForm} from "@pages/MasterData/Country/CreateOrUpdateForm";

const Country: React.FC = () => {
    const {countryStore: mainStore} = useStore();
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'ma',
            dataIndex: 'code',
            width: 200,
            sorter: true
        },
        {
            dataIndex: 'name',
            title: 'ten',
        },
        {
            dataIndex: 'phoneCode',
            title: 'phoneCode',
        },
        {
            dataIndex: 'currencyCode',
            title: 'currencyCode',
        }
    ], {
        actions: [
            {
                title: 'view',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                }
            }
        ],
        ns: mainStore.getNamespaceLocale()
    });
    const topActions: IActionBtn[] = [
        {
            title: 'addNew',
            permission: 'MasterData.Tinh.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            }
        }
    ];
    return (
        <>
            <OrdCrudPage stored={mainStore}
                         topActions={topActions}
                         columns={columns}
                         searchForm={(f) => <SearchFilterText span={10}/>}
                         entityForm={form => <CountryCreateOrUpdateForm/>}
            ></OrdCrudPage>
        </>)
        ;
}
export default (Country);

