import React, { useEffect, useState } from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Form, Row, Space, TableColumnsType, Tag } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { FeedbackCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { useTranslation } from "react-i18next";
import dateUtil from "@ord-core/utils/date.util";
import { FeedbackFilter } from "./FeedbackFilter";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { FeedbackApiResourceService } from "@api/my-shop/FeedbackApiResourceService";
import { ReadOutlined } from "@ant-design/icons";
import { FeedbackDto } from "@api/my-shop/index.defs";

const Feedback: React.FC = () => {
    const { feedbackStore: mainStore } = useStore();
    const { t } = useTranslation('feedback');
    const { t: tEnum } = useTranslation('enum');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: t('fullName'),
            dataIndex: 'fullName',
            width: 100,
        },
        {
            dataIndex: 'feedbackDate',
            title: t('feedbackDate'),
            width: 100,
            render: value => value ? dateUtil.toFormat(value, "DD/MM/YYYY") : "",
        },
        {
            dataIndex: 'provinceName',
            title: t('province'),
            width: 100
        },
        // {
        //     dataIndex: 'districtName',
        //     title: t('district'),
        //     width: 100
        // },
        {
            dataIndex: 'communeName',
            title: t('commune'),
            width: 100
        },
        {
            dataIndex: 'address',
            title: t('address'),
            width: 200,
            render: value => {
                return <div> {value.substring(0, 90)}</div>
            }
        },
        {
            dataIndex: 'content',
            title: t('content'),
            width: 200,
            render: value => {
                return <div> {value.substring(0, 90)}</div>
            }
        },
        {
            title: 'status',
            dataIndex: 'isRead',
            width: 100,
            render: value => {
                return <>
                    {value != true ?
                        <div><Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
                            {t('notRead')}
                        </Tag></div>
                        : <div><Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                            {t('read')}
                        </Tag></div>
                    }
                </>
            }
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: 'ActivityMonitoring.Feedback',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                content: () => (<div>
                    <Space>
                        <ReadOutlined style={{ marginLeft: '5px', marginRight: '5px', color: '#007cba' }} />
                        {t('read')}
                    </Space>
                </div>),
                onClick: (d: FeedbackDto) => {
                    FeedbackApiResourceService.updateReadById({ id: d.id || "" })
                        .then(ret => {
                            if (ret.isSuccessful) { mainStore.refreshGridData(); }
                        })
                },
                hiddenIf: (d) => {
                    return d.isRead ?? false
                }
            },
        ],
        ns: mainStore.getNamespaceLocale()
    });
    const topActions: IActionBtn[] = [
        {
            title: 'exportExcel',
            permission: 'ActivityMonitoring.Answer',
            onClick: () => {
                handlerExcel().then();
            }
        },
    ];

    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();

            const blobResult = await FeedbackApiResourceService.exportExcelReport(
                {
                    body: {
                        ...mainStore.searchFormRef?.getFieldsValue()
                    }
                }, {
                responseType: 'blob'
            }) as any;

            const now = new Date();
            const pad = (n: number) => n.toString().padStart(2, '0');

            const formattedDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;

            const fileName = `${t('fileExcel.FileReportName').replace('.xlsx', '')} ${formattedDate}.xlsx`;

            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCommonValidateForm();
        } finally {
            uiUtils.clearBusy();
        }
    }


    return (
        <OrdCrudPage stored={mainStore}
            topActions={topActions}
            columns={columns}
            contentTopTable={<><div className="mt-2 mb-5"><span
                className={"text-primary font-bold"}>{t('pageTitle')}</span></div></>}
            searchForm={(f) => <> <FeedbackFilter /> </>
            }
            entityForm={form => <FeedbackCreateOrUpdateForm />}
        ></OrdCrudPage>
    )
        ;
}
export default (Feedback);

