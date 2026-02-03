import React, { useEffect, useState } from "react";
import OrdCrudPage from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType, Tag } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import DateUtil from "@ord-core/utils/date.util";
import { useTranslation } from "react-i18next";
import { PostFilter } from "./PostFilter";
import { ComboOptionDto } from "@api/index.defs";
import { PostCategoryApiResourceService } from "@api/my-shop/PostCategoryApiResourceService";
import {
    PostReportPagedDto,
    ProjectInformationDto
} from "@api/my-shop/index.defs";
import { ImageDetail } from "@ord-components/image/imageDetail";
import { ApprovalStatusCell } from "./ApprovalStatusCell";
import { PostCreateOrUpdateForm } from "@pages/Post/Post/CreateOrUpdateForm";
import RejectPostModalModal from "./RejectModal";

const PostReport: React.FC = () => {
    const { postReportStore: mainStore } = useStore();
    const { t } = useTranslation('post-report');
    const [lstCategory, setLstCategory] = useState<ComboOptionDto[]>([]);
    const [isShowApprovalModal, setShowApprovalModal] = useState(false);
    const [selectedPost, setSelectedPost] = useState<any>(null);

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
        fetchCategories();
    }, []);

    const userMap = new Map(lstCategory.map(category => [category.value, category.displayName]));
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'postTitle',
            dataIndex: 'title',
            width: 200,
            render: (value, record: ProjectInformationDto) => {
                return <div className="flex items-center space-x-4">
                    <ImageDetail value={record.imageUrl} width={40} />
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
                ))}</>
            },
        },
        {
            dataIndex: 'publishedDateTime',
            title: 'publishedDateTime',
            width: 120,
            render: value => value ? DateUtil.toFormat(value, "DD/MM/YYYY") : "",
        },
        {
            dataIndex: 'approvedDateTime',
            title: 'approvedDateTime',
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
        //         return <>{value ?
        //             <div><Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]"
        //                       bordered={false}>{t('published')}</Tag></div> :
        //             <div><Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]"
        //                       bordered={false}>{t('notPublished')}</Tag></div>}</>
        //     }
        // }
    ], {
        actions: [
            {
                title: 'view',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                }
            },
            {
                title: 'approve',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openApproveModal(ret);
                    });
                },
                hiddenIf: (record: PostReportPagedDto) => {
                    return record.approvalStatus !== 'PENDING';
                },
            },
            {
                title: 'reject',
                onClick: (d: any) => {
                    setSelectedPost(d);
                    setShowApprovalModal(true);
                },
                hiddenIf: (record: PostReportPagedDto) => {
                    return record.approvalStatus !== 'PENDING';
                }
            }
        ],
        ns: mainStore.getNamespaceLocale()
    });

    return (
        <>
            <OrdCrudPage
                stored={mainStore}
                topActions={[]}
                columns={columns}
                contentTopTable={<>
                    <div className="mt-2 mb-5"><span className={"text-primary font-bold"}>{t('pageTitle')}</span></div>
                </>}

                searchForm={(f) => <PostFilter />}
                entityForm={form => (
                    <PostCreateOrUpdateForm mode={mainStore.createOrUpdateModal.mode ?? 'viewDetail'} />
                )}
            />
            <RejectPostModalModal
                visible={isShowApprovalModal}
                onCancel={() => setShowApprovalModal(false)}
                record={selectedPost}
            />
        </>
    );
};
export default PostReport;
