import React from "react";
import OrdCrudPage, {IActionBtn} from "@ord-components/crud/OrdCrudPage";
import {useStore} from "@ord-store/index";
import {TableColumnsType} from "antd";
import {useTranslation} from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import {SystemDictionaryCreateOrUpdateForm} from "./CreateOrUpdateForm";
import {SystemDictionaryFilter} from "@pages/MasterData/SystemDictionary/SystemDictionaryFilter";
import {IsActivedColumn} from "@ord-components/table/columns/IsActivedColumn";
import {SystemDictionaryDto} from "@api/my-shop/index.defs";

const SystemDictionary: React.FC = () => {
    const {systemDictionaryStore: mainStore, selectDataSourceStore} = useStore();
    const {t} = useTranslation('system-dictionary');
    const {t: tEnum} = useTranslation('enum');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: t('dictionaryType'),
            dataIndex: 'dictionaryType',
            width: 100,
            render: (v, record: SystemDictionaryDto) => {
                return <>
                    {record.dictionaryType ? tEnum('ComboEnum.DictionaryTypeEnum.' + record.dictionaryType) : ""}
                </>;
            },
        },
        {
            title: t('code'),
            dataIndex: 'code',
            width: 150,
        },
        {
            dataIndex: 'name',
            title: t('name'),
            width: 200,
        },
        {
            dataIndex: 'nameEn',
            title: t('nameEn'),
            width: 200,
        },
        {
            dataIndex: 'orderNumber',
            title: t('orderNumber'),
            width: 80,
            align:'right'
        },
        IsActivedColumn()
    ], {
        actions: [
            {
                title: 'view',
                permission: 'MasterData.SystemDictionary',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'MasterData.SystemDictionary.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'MasterData.SystemDictionary.Remove',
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
            permission: 'MasterData.SystemDictionary.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal({
                        type: 'Feature'
                    }
                );
            }
        }
    ];

    return (
        <>
            <OrdCrudPage stored={mainStore}
                         topActions={topActions}
                         columns={columns}
                         searchForm={(f) => <SystemDictionaryFilter/>}
                         entityForm={form => <SystemDictionaryCreateOrUpdateForm/>}
                         onEntitySavedSuccess={() => selectDataSourceStore.clearByName('SystemDictionary')}
            ></OrdCrudPage>
        </>)
        ;
}
export default (SystemDictionary);

