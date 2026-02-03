import React, { useEffect, useState } from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Form, Row, TableColumnsType, Tag } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { AnswerCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { useTranslation } from "react-i18next";
import dateUtil from "@ord-core/utils/date.util";
import { AnswerFilter } from "./AnswerFilter";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { RiskAssessmentsApiResourceService } from "@api/my-shop/RiskAssessmentsApiResourceService";

const Answer: React.FC = () => {
    const { riskAssessmentAnswerStore: mainStore } = useStore();
    const { t } = useTranslation('risk-assessment-answer');
    const { t: tEnum } = useTranslation('enum');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            dataIndex: 'assessmentDate',
            title: 'assessmentDate',
            width: 100,
            sorter: true,
            render: value => value ? dateUtil.toFormat(value, "DD/MM/YYYY") : "",
        },
        {
            dataIndex: 'riskLevel',
            title: 'riskLevel',
            width: 100,
            render: value => {
                return <div>
                    {value == 'LOW' && <Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                        {tEnum('ComboEnum.RiskLevelEnum.LOW')}
                    </Tag>}
                    {value == 'MEDIUM' && <Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
                        {tEnum('ComboEnum.RiskLevelEnum.MEDIUM')}
                    </Tag>}
                    {value == 'CRITICAL' && <Tag className="min-w-[100px] text-center text-[#D70000] bg-[#FFE5E5]" bordered={false}>
                        {tEnum('ComboEnum.RiskLevelEnum.CRITICAL')}
                    </Tag>}
                    {value == 'HIGH' && <Tag className="min-w-[100px] text-center text-[#D70000] bg-[#FFE5E5]" bordered={false}>
                        {tEnum('ComboEnum.RiskLevelEnum.HIGH')}
                    </Tag>}
                </div>
            }
        },

    ], {
        actions: [
            {
                title: 'view',
                permission: 'ActivityMonitoring.Answer',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(result => {
                        mainStore.openViewDetailModal(result);
                    })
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

            const blobResult = await RiskAssessmentsApiResourceService.exportExcelReport(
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
            searchForm={(f) => <> <AnswerFilter /> </>
            }
            entityForm={form => <AnswerCreateOrUpdateForm />}
        ></OrdCrudPage>
    )
        ;
}
export default (Answer);

