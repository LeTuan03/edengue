import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType, Tooltip } from "antd";
import { Trans, useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { EpidemicMonitoringFilter } from "../../EpidemicMonitoringFilter";
import './CreateOrUpdateForm.scss';
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import { ReportCaseSummaryDetailApiResourceService } from "@api/my-shop/ReportCaseSummaryDetailApiResourceService";
import Utils from "@ord-core/utils/utils";
import { InfoCircleOutlined } from "@ant-design/icons";

const ListReportDetail: React.FC = () => {
    const { reportCaseSummaryReportStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('report-case-summary');

    const user = sessionStore.appSession.user;
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);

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
            title: t('tableHeader1NumberCheck'),
            children: [
                {
                    title: t('tableHeader2Noti'),
                    children: [
                        {
                            title: t('tableHeader3'),
                            width: 120,
                            dataIndex: 'totalWarningCase',
                            align: 'right',
                        },
                        {
                            title: t('tableHeader3Child'),
                            width: 80,
                            dataIndex: 'warningCaseUnder15',
                            align: 'right',
                        },
                        {
                            title: t('tableHeader3Total'),
                            width: 120,
                            dataIndex: 'cumulativeWarningCase',
                            align: 'right',
                        },
                    ]
                },
                {
                    title: t('tableHeader2Critical'),
                    children: [
                        {
                            title: t('tableHeader3'),
                            width: 120,
                            dataIndex: 'totalDengueCase',
                            align: 'right',
                        },
                        {
                            title: t('tableHeader3Child'),
                            width: 80,
                            dataIndex: 'dengueCasesUnder15',
                            align: 'right',
                        },
                        {
                            title: t('tableHeader3Total'),
                            width: 120,
                            dataIndex: 'cumulativeDengueCase',
                            align: 'right',
                        },
                    ]
                },
                {
                    title: t('tableHeader2Total'),
                    width: 120,
                    dataIndex: 'totalCase',
                    align: 'right',
                },
                {
                    title: t('tableHeader2Sum'),
                    width: 120,
                    dataIndex: 'cumulativeCase',
                    align: 'right',
                },
            ]
        },
        {
            title: t('tableHeader1NumberDie'),
            children: [
                {
                    title: t('tableHeader2Die'),
                    width: 120,
                    dataIndex: 'totalDeath',
                    align: 'right',
                },
                {
                    title: t('tableHeader2Child'),
                    width: 80,
                    dataIndex: 'deathUnder15',
                    align: 'right',
                },
                {
                    title: t('tableHeader2TotalDie'),
                    width: 120,
                    dataIndex: 'cumulativeDeath',
                    align: 'right',
                },
            ]
        },
    ], {
        // hiddenRowIndex:true,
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
            const blobResult = await ReportCaseSummaryDetailApiResourceService.exportExcelReport(
                {
                    body: {
                        ...mainStore.searchFormRef?.getFieldsValue()
                    }
                }, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileReportName');
            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCommonValidateForm()
        } finally {
            uiUtils.clearBusy();
        }
    }

    const handlerExcelCheckStatus = async () => {
        const status = await ReportCaseSummaryDetailApiResourceService.getDoneStatus(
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
                    // values={lPrm}
                    components={{ italic: <i />, bold: <strong /> }}></Trans>),
                onOk: async (d) => {
                    await handlerExcel()
                }
            });
        } else {
            await handlerExcel()
        }
    }

    const handlerPrint = async () => {
        uiUtils.setBusy();
        try {
            const resultBlob = await ReportCaseSummaryDetailApiResourceService.printReport({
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

    const handlerPrintCheckStatus = async () => {
        const status = await ReportCaseSummaryDetailApiResourceService.getDoneStatus(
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
                    // values={lPrm}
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
                fieldsNotReset={listFieldNotReset}
                textFilter={t('textFilterMonthWeek')}
                contentTopTable={<>
                    <div className="mt-2 mb-5"><span
                        className={"text-primary font-bold"}>{t('tab2')}</span></div>
                </>}
                searchForm={(f) => <EpidemicMonitoringFilter requiredMonthWeek />}
                hidePagination={true}
            ></OrdCrudPageTab>
        </div>)
}

export default ListReportDetail
