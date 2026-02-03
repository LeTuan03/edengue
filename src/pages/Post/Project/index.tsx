import React from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Space, TableColumnsType, Tag } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { ProjectCreateOrUpdateForm } from "./CreateOrUpdateForm";
import DateUtil from "@ord-core/utils/date.util";
import { useTranslation } from "react-i18next";
import { ProjectInfomationFilter } from "./ProjectInfomationFilter";
import { ProjectInformationDto } from "@api/my-shop/index.defs";
import { ImageDetail } from "@ord-components/image/imageDetail";

const ProjectInfomation: React.FC = () => {
    const { projectInformationStore: mainStore } = useStore();
    const { t } = useTranslation('project-infomation');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'name',
            dataIndex: 'name',
            width: 200,
            render: (value, record: ProjectInformationDto) => {
                return <div className="flex items-center space-x-4">
                    <ImageDetail value={record.imageUrl} width={60} />
                    <div>
                        <div>
                            <a className="font-medium" href={"/project-infomation/" + record.slug} target={"_blank"}>{value}</a>
                        </div>
                        {record.isMain && (
                            <Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                                {t('isMain')}
                            </Tag>
                        )}
                    </div>
                </div>;
            }
        },
        {
            dataIndex: 'organization',
            title: 'organization',
            width: 200
        },
        {
            title: 'date',
            width: 200,
            render: (value, record: any) => {
                return <div>
                    {DateUtil.toFormat(record.startDate, "DD/MM/YYYY")} - {DateUtil.toFormat(value.endDate, "DD/MM/YYYY")}
                </div>;
            }
        },
        {
            dataIndex: 'publishedDateTime',
            title: 'publishedDateTime',
            width: 120,
            render: value => value ? DateUtil.toFormat(value, "DD/MM/YYYY") : "",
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
                permission: 'Portal.Project',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                }
            },
            {
                title: 'edit',
                permission: 'Portal.Project.CreateOrUpdate',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openUpdateModal(ret);
                    });
                }
            },
            {
                title: 'remove',
                permission: 'Portal.Project.Remove',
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
            permission: 'Portal.Project.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            }
        }
    ];

    return (
        <>
            <OrdCrudPage
                stored={mainStore}
                topActions={topActions}
                columns={columns}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('pageTitle')}</span></div></>}
                searchForm={(f) => <ProjectInfomationFilter />}
                entityForm={form => <ProjectCreateOrUpdateForm />}
                addNewCheckBox={false}
            ></OrdCrudPage>
        </>)
        ;
}
export default (ProjectInfomation);

