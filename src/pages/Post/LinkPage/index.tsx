import React from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Space, TableColumnsType, Tag } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { LinPageCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { useTranslation } from "react-i18next";
import { SearchFilterText } from "@ord-components/forms/search/SearchFilterText";
import { LinkPageDto, PostPostDto } from "@api/my-shop/index.defs";
import { ImageDetail } from "@ord-components/image/imageDetail";
import { CheckCircleOutlined } from "@ant-design/icons";
import uiUtils from "@ord-core/utils/ui.utils";
import { LinkPageApiResourceService } from "@api/my-shop/LinkPageApiResourceService";

const LinkPage: React.FC = () => {
    const { linkPageStore: mainStore } = useStore();
    const { t } = useTranslation('link-page');

    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'name',
            dataIndex: 'title',
            width: 200,
            render: (value, record: LinkPageDto) => {
                return <div className="flex items-center space-x-4">
                    <ImageDetail value={record.imageUrl} width={60} />
                    <div>
                        <a className="font-medium" href={record.url} target={"_blank"}>{value}</a>
                    </div>
                </div>;
            }
        },
        {
            dataIndex: 'note',
            title: 'note',
            width: 300,
        },
        {
            dataIndex: 'published',
            title: 'status',
            width: 120,
            render: value => {
                return <>
                    {value ?
                        <div><Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                            {t('published')}
                        </Tag></div> :
                        <div><Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
                            {t('notPublished')}
                        </Tag></div>}
                </>
            }
        }
    ], {
        actions: [
            {
                title: 'view',
                permission: 'Portal.LinkPage',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'Portal.LinkPage.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'publish',
                permission: 'Portal.Post.CreateOrUpdate',
                content: (record: any) => {
                    return <>
                        <Space >
                            <CheckCircleOutlined style={{ marginLeft: '5px', marginRight: '5px', color: '#007cba' }} />
                            {t('publish')}
                        </Space>
                    </>
                },
                onClick: (d: any) => {
                    publish(d);
                },
                hiddenIf: (d: PostPostDto) => {
                    return d.published ?? false;
                },
            },
            {
                title: 'remove',
                permission: 'Portal.LinkPage.Remove',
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
            permission: 'Portal.LinkPage.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            }
        }
    ];

    const publish = (d: any) => {
        LinkPageApiResourceService.publish({ id: d.id || "" })
            .then(ret => {
                if (ret.isSuccessful) {
                    uiUtils.showSuccess(t('success'));
                    mainStore.refreshGridData();
                } else {
                    uiUtils.showError(ret.errorTranslate);
                }
            });
    }

    return (
        <>
            <OrdCrudPage stored={mainStore}
                topActions={topActions}
                columns={columns}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('pageTitle')}</span></div></>}
                searchForm={(f) => <SearchFilterText span={10} placeHolder={t('filterSearch')} />}
                entityForm={form => <LinPageCreateOrUpdateForm />}
            ></OrdCrudPage>
        </>)
        ;
}
export default (LinkPage);

