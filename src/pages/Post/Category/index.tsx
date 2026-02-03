import React from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { PostCategoryCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { useTranslation } from "react-i18next";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";

const PostCategory: React.FC = () => {
    const { postCategoryStore: mainStore, selectDataSourceStore } = useStore();
    const { t } = useTranslation('post-category');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'categoryName',
            dataIndex: 'name',
            width: 120,
        },
        {
            dataIndex: 'description',
            title: 'description',
            width: 300,
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: 'Portal.Post',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'Portal.Post.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'Portal.Post.Remove',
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
            permission: 'Portal.Post.CreateOrUpdate',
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
                contentTopTable={<><div className="mt-2 mb-5"><span
                className={"text-primary font-bold"}>{t('pageTitle')}</span></div></>}
                searchForm={(f) => <SearchFilterText span={10} placeHolder={t('filterSearch')}/>}
                entityForm={form => <PostCategoryCreateOrUpdateForm />}
                onEntitySavedSuccess={() => (selectDataSourceStore.clearByName('PostCategory'))}
            ></OrdCrudPage>
        </>)
        ;
}
export default (PostCategory);

