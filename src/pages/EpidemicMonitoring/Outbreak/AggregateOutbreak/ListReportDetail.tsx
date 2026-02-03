import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType, Tooltip } from "antd";
import { Trans, useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { EpidemicMonitoringFilter } from "../../EpidemicMonitoringFilter";
import './CreateOrUpdateForm.scss';
import { ReportOutbreakSummaryDetailApiResourceService } from "@api/my-shop/ReportOutbreakSummaryDetailApiResourceService";
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import { InfoCircleOutlined } from "@ant-design/icons";

const ListReportOutbreakDetail: React.FC = () => {
    const { reportOutbreakSummaryReportStore: mainStore } = useStore();
    const { t } = useTranslation('outbreak');
    const [typeReport, setTypeReport] = useState('MONTH');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: t('tableHeader1Address'),
            dataIndex: 'name',
            align: 'left',
            width: 200,
            render: (value, record) => {
                return <>{value} {record.isNotDone && <> <Tooltip title={t('reportNotDone')}><InfoCircleOutlined style={{ marginLeft: 5, color: '#e9890a' }} /></Tooltip> </>}</>
            }
        },

        {
            title: typeReport == 'MONTH' ? t('tableHeader1Month') : t('tableHeader1Week'),
            children: [
                {
                    title: t('tableHeader2Detect'),
                    width: 120,
                    dataIndex: 'detection',
                    align: 'right',
                },
                {
                    title: t('tableHeader2Handle'),
                    width: 120,
                    dataIndex: 'handle',
                    align: 'right',
                },
            ],
        },
        {
            title: t('tableHeader1Total'),
            children: [
                {
                    title: t('tableHeader2Detect'),
                    width: 120,
                    dataIndex: 'cumulativeDetection',
                    align: 'right',
                },
                {
                    title: t('tableHeader2Handle'),
                    width: 120,
                    dataIndex: 'cumulativeHandle',
                    align: 'right',
                },
            ]
        },
        {
            title: t('tableHeader1Note'),
            dataIndex: 'handlingPoint',
            align: 'left',
            width: 200,
        },
    ], {
        actions: [],
        ns: mainStore.getNamespaceLocale()
    });

    const topActions: IActionBtn[] = [
        {
            title: 'print',
            permission: 'EpidemicMonitoring.DengueCase.GetPaged',
            onClick: () => {
                handlerPrintCheckStatus();
            }
        },
        {
            title: 'exportExcel',
            permission: 'EpidemicMonitoring.DengueCase.GetPaged',
            onClick: () => {
                handlerExcelCheckStatus();
            }
        },
    ];

    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportOutbreakSummaryDetailApiResourceService.exportExcelReport(
                {
                    body: {
                        ...mainStore.searchFormRef?.getFieldsValue()
                    }
                }, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileName');
            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCommonValidateForm()
        } finally {
            uiUtils.clearBusy();
        }
    }
    const handlerPrint = async () => {
        uiUtils.setBusy();
        try {
            const resultBlob = await ReportOutbreakSummaryDetailApiResourceService.printReport({
                body: {
                    ...mainStore.searchFormRef?.getFieldsValue()
                }
            }, {
                responseType: 'blob'
            }) as any;
            uiUtils.showPrintWindow(resultBlob);
        } catch (error) {
            uiUtils.showError(t('API call failed'))
        } finally {
            uiUtils.clearBusy();
        }
    };

    const handlerExcelCheckStatus = async () => {
        const status = await ReportOutbreakSummaryDetailApiResourceService.getDoneStatus(
            {
                body: {
                    ...mainStore.searchFormRef?.getFieldsValue()
                }
            }) as Boolean;
        if (!status) {
            uiUtils.showConfirm({
                data: {},
                title: t('confirmExport'),
                content: (<Trans ns={'report-case-summary'}
                    i18nKey="confirmExportReport"
                    // values={}
                    components={{ italic: <i />, bold: <strong /> }}></Trans>),
                onOk: async (d) => {
                    await handlerExcel()
                }
            });
        } else {
            await handlerExcel()
        }
    }

    const handlerPrintCheckStatus = async () => {
        const status = await ReportOutbreakSummaryDetailApiResourceService.getDoneStatus(
            {
                body: {
                    ...mainStore.searchFormRef?.getFieldsValue()
                }
            }) as Boolean;
        if (!status) {
            uiUtils.showConfirm({
                data: {},
                title: t('confirmExport'),
                content: (<Trans ns={'report-case-summary'}
                    i18nKey="confirmExportReport"
                    // values={}
                    components={{ italic: <i />, bold: <strong /> }}></Trans>),
                onOk: async (d) => {
                    await handlerPrint()
                }
            });
        } else {
            await handlerPrint()
        }
    }

    return (
        <div className="div-aggregate-outbreak hide-last-rowindex">
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                textFilter={t('textFilterMonthWeek')}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('tab2BaoCao')}</span></div></>}
                searchForm={(f) => <EpidemicMonitoringFilter requiredMonthWeek onChangeTypeReport={(d) => { setTypeReport(d) }} />}
                hidePagination={true}
            ></OrdCrudPageTab>
        </div>)
}

export default ListReportOutbreakDetail
