import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { EpidemicMonitoringFilter } from "../../EpidemicMonitoringFilter";
import './CreateOrUpdateForm.scss';
import Utils from "@ord-core/utils/utils";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { ReportTestSampleDetailApiResourceService } from "@api/my-shop/ReportTestSampleDetailApiResourceService";

const ListTestSampleDetail: React.FC = () => {
    const { reportTestSampleReportStore: mainStore, sessionStore } = useStore();
    const user = sessionStore.appSession.user;
    const { t } = useTranslation('test-sample');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'region',
            dataIndex: 'communeName',
            width: 150,
            align: 'left'
        },
        {
            title: t('sampleCount'),
            children: [
                {
                    title: t('content'),
                    width: 80,
                    dataIndex: 'content',
                    align: 'center'
                },
                {
                    title: t('d1SampleCount'),
                    width: 80,
                    dataIndex: 'd1SampleCount',
                    align: 'right',
                },
                {
                    title: t('d2SampleCount'),
                    width: 80,
                    dataIndex: 'd2SampleCount',
                    align: 'right',
                },
                {
                    title: t('d3SampleCount'),
                    width: 80,
                    dataIndex: 'd3SampleCount',
                    align: 'right',
                },
                {
                    title: t('d4SampleCount'),
                    width: 80,
                    dataIndex: 'd4SampleCount',
                    align: 'right',
                },
                {
                    title: t('totalSamples'),
                    width: 100,
                    dataIndex: 'totalSamples',
                    align: 'right',
                },
            ]
        },
        {
            title: t('macElisa'),
            children: [
                {
                    title: t('macElisaPositive'),
                    width: 150,
                    dataIndex: 'macElisaPositive',
                    align: 'right',
                },
                {
                    title: t('macElisaTests'),
                    width: 120,
                    dataIndex: 'macElisaTests',
                    align: 'right',
                },
            ]
        },
        {
            title: 'pendingTypingSamples',
            width: 100,
            dataIndex: 'pendingTypingSamples',
            align: 'right',
        },
        {
            title: 'pendingMacElisaTests',
            width: 100,
            dataIndex: 'pendingMacElisaTests',
            align: 'right',
        },
        {
            title: 'notes',
            width: 150,
            dataIndex: 'notes',
            align: 'left',
        },
    ], {
        actions: [],
        ns: mainStore.getNamespaceLocale()
    });
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);
    const topActions: IActionBtn[] = [
        {
            title: 'print',
            permission: 'EpidemicMonitoring.TestSample.GetPaged',
            onClick: () => {
                handlerPrint();
            }
        },
        {
            title: 'exportExcel',
            permission: 'EpidemicMonitoring.TestSample.GetPaged',
            onClick: () => {
                handlerExcel();
            }
        },
    ];
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportTestSampleDetailApiResourceService.exportExcelReport(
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
    const handlerPrint = async () => {
        uiUtils.setBusy();
        try {
            const resultBlob = await ReportTestSampleDetailApiResourceService.printReport({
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
    return (
        <div className="div-vector-aggregate  hide-last-rowindex">
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                textFilter={t('textFilter')}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('tab2BaoCao')}</span></div></>}
                searchForm={(f) => <EpidemicMonitoringFilter requiredMonthWeek isShowCommune={false} />}
                hidePagination={true}
                fieldsNotReset={listFieldNotReset}
            ></OrdCrudPageTab>
        </div>)
}

export default ListTestSampleDetail
