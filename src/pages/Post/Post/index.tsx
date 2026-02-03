import React, { useEffect, useState } from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Modal, Space, TableColumnsType, Tag } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { PostCreateOrUpdateForm } from "./CreateOrUpdateForm";
import DateUtil from "@ord-core/utils/date.util";
import { useTranslation } from "react-i18next";
import { PostFilter } from "./PostFilter";
import { ComboOptionDto } from "@api/index.defs";
import { PostCategoryApiResourceService } from "@api/my-shop/PostCategoryApiResourceService";
import { PostDto, PostPostDto, ProjectInformationDto } from "@api/my-shop/index.defs";
import { ImageDetail } from "@ord-components/image/imageDetail";
import { PostApiResourceService } from "@api/my-shop/PostApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import { CheckCircleOutlined } from "@ant-design/icons";
import { OrdConfirmProps } from "@ord-components/confirm/OrdConfirm";
import { CloseIconCustom } from "@ord-core/theme/icon.config";
import { ApprovalStatusCell } from "../PostReport/ApprovalStatusCell";

const Post: React.FC = () => {
    const { postStore: mainStore } = useStore();
    const { t } = useTranslation('post');
    const [lstCategory, setLstCategory] = useState<ComboOptionDto[]>([]);
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const result = await PostCategoryApiResourceService.getComboOptions();
                if (result && result.length !== 0) {
                    setLstCategory(result);
                }
            } catch (error) {
                console.error("Lỗi khi lấy danh sách category:", error);
            }
        };
        fetchCategories().then(); // Gọi hàm async
    }, []);

    const userMap = new Map(lstCategory.map(category => [category.value, category.displayName]));
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'postTitle',
            dataIndex: 'title',
            width: 200,
            render: (value, record: ProjectInformationDto) => {
                return <div className="flex items-center space-x-4">
                    <ImageDetail value={record.imageUrl} width={60} />
                    <div>
                        <a className="font-medium" href={"/single/" + record.slug} target={"_blank"}>{value}</a>
                    </div>
                </div>;
            }
        },
        {
            dataIndex: 'category',
            title: 'category',
            width: 120,
            render: value => {
                return <> {value && value.map((it: any, idx: number) => (
                    <Tag style={{ marginBottom: 2 }} key={idx}> {userMap.get(it) || ""} </Tag>
                ))}</>
            },
        },
        {
            dataIndex: 'tags',
            title: 'tags',
            width: 120,
            render: value => {
                return <> {value && value.map((it: any, idx: number) => (
                    <Tag style={{ marginBottom: 2 }} key={idx}> {it} </Tag>
                ))
                }</>
            },
        },
        {
            dataIndex: 'publishedDateTime',
            title: 'publishedDateTime',
            width: 120,
            render: value => value ? DateUtil.toFormat(value, "DD/MM/YYYY") : "",
        },
        {
            dataIndex: 'approvalStatus',
            title: 'approvalStatus',
            width: 140,
            render: (value: string) => {
                return <ApprovalStatusCell status={value} />
            }
        },
        // {
        //     dataIndex: 'published',
        //     title: 'status',
        //     width: 120,
        //     render: value => {
        //         return <>
        //             {value ?
        //                 <div><Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
        //                     {t('published')}
        //                 </Tag></div> :
        //                 <div><Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
        //                     {t('notPublished')}
        //                 </Tag></div>}
        //         </>
        //     }
        // }
    ], {
        actions: [
            {
                title: 'view',
                permission: 'Portal.Post',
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
                permission: 'Portal.Post.CreateOrUpdate',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openUpdateModal(ret);
                    });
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

    const publish = (d: PostPostDto) => {
        Modal.confirm({
            title: t('publishTitle'),
            content: t('publishContent'),
            okText: t('yesOption'),
            cancelText: t('no'),
            onOk: () => {
                handlePublish(d)
            }
        });
    }

    const handlePublish = (data: any) => {
        PostApiResourceService.publish({ id: data.id || "" })
            .then(ret => {
                if (ret.isSuccessful) {
                    uiUtils.showSuccess(t('success'));
                    mainStore.refreshGridData();
                } else {
                    uiUtils.showError(ret.errorTranslate);
                }
            });
    };

    return (
        <>
            <OrdCrudPage stored={mainStore}
                topActions={topActions}
                columns={columns}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('pageTitle')}</span></div></>}
                searchForm={(f) => <PostFilter />}
                entityForm={form => (
                    <PostCreateOrUpdateForm mode={mainStore.createOrUpdateModal.mode ?? 'addNew'} />
                )}
            ></OrdCrudPage>
        </>)
        ;
}
export default (Post);

