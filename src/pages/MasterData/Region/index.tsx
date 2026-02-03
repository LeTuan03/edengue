import { useStore } from "@ord-store/index";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import {TableColumnsType } from "antd";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { SearchFilterText } from "@ord-components/forms/search/SearchFilterText";
import { RegionCreateOrUpdateForm } from "./CreateOrUpdataForm";
const Region: React.FC = () => {
    const { regionStore: mainStore } = useStore();
    const { t } = useTranslation('region');
    const navigate = useNavigate();
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: t('regionCode'),
            dataIndex: 'code',
        },
        {
            dataIndex: 'name',
            title: t('regionName'),
        }
    ], {
        actions: [
            {
                title: 'view',
                permission: 'MasterData.Region',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'MasterData.Region.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'MasterData.Region.Remove',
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
            permission: 'MasterData.Region.CreateOrUpdate',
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
                searchForm={(f) => <SearchFilterText span={10} />}
                entityForm={form => <RegionCreateOrUpdateForm />}
            ></OrdCrudPage>
        </>
    )
}
export default (Region);