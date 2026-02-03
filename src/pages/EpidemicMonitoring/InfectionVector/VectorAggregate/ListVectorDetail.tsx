import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import './CreateOrUpdateForm.scss';
import DateUtil from "@ord-core/utils/date.util";
import Utils from "@ord-core/utils/utils";
import { InfectionVectorFilter } from "@pages/EpidemicMonitoring/InfectionVector/InfectionVectorFilter";
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import { ReportVectorSummaryDetailApiResourceService } from "@api/my-shop/ReportVectorSummaryDetailApiResourceService";

const ListVectorDetail: React.FC = () => {
    const { reportVectorSummaryReportStore: mainStore, sessionStore } = useStore();
    const user = sessionStore.appSession.user;
    const { t } = useTranslation('aggregate-infection-vector');
    const [titleList, setTitleList] = useState<string>('Báo cáo véc-tơ tổng hợp');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'region',
            dataIndex: 'communeName',
            width: 150,
            align: 'left'
        },
        {
            title: 'dateOfInvestigation',
            width: 100,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.dateOfInvestigation, 'dd/MM/yyyy');
            },
        },
        {
            title: 'householdInvestigation',
            dataIndex: 'householdInvestigation',
            width: 80,
            align: 'right',
        },
        {
            title: 'larvaeInfo',
            children: [
                {
                    title: t('biInfo'),
                    children: [
                        {
                            title: 'Ae.aegypti',
                            width: 100,
                            dataIndex: 'aegyptiBILarvae',
                            align: 'right',
                        },
                        {
                            title: 'Ae.albo',
                            width: 80,
                            dataIndex: 'alboBILarvae',
                            align: 'right',
                        },
                    ]
                },
                {
                    title: t('hiInfo'),
                    children: [
                        {
                            title: 'Ae.aegypti',
                            width: 100,
                            dataIndex: 'aegyptiHILarvae',
                            align: 'right',
                        },
                        {
                            title: 'Ae.albo',
                            width: 80,
                            dataIndex: 'alboHILarvae',
                            align: 'right',
                        },
                    ]
                },
                {
                    title: t('ciInfo'),
                    children: [
                        {
                            title: 'Ae.aegypti',
                            width: 100,
                            dataIndex: 'aegyptiCILarvae',
                            align: 'right',
                        },
                        {
                            title: 'Ae.albo',
                            width: 80,
                            dataIndex: 'alboCILarvae',
                            align: 'right',
                        },
                    ]
                },
                {
                    title: t('lqInfo'),
                    children: [
                        {
                            title: 'Ae.aegypti',
                            width: 100,
                            dataIndex: 'aegyptiLQLarvae',
                            align: 'right',
                        },
                        {
                            title: 'Ae.albo',
                            width: 80,
                            dataIndex: 'alboLQLarvae',
                            align: 'right',
                        },
                    ]
                },
            ]
        },
        {
            title: 'mosquitoInfo',
            children: [
                {
                    title: t('diInfo'),
                    children: [
                        {
                            title: 'Ae.aegypti',
                            width: 100,
                            dataIndex: 'aegyptiDIMosquito',
                            align: 'right',
                        },
                        {
                            title: 'Ae.albo',
                            width: 80,
                            dataIndex: 'alboDIMosquito',
                            align: 'right',
                        },
                    ]
                },
                {
                    title: t('hiMosquitoinfo'),
                    children: [
                        {
                            title: 'Ae.aegypti',
                            width: 100,
                            dataIndex: 'aegyptiHIMosquito',
                            align: 'right',
                        },
                        {
                            title: 'Ae.albo',
                            width: 80,
                            dataIndex: 'alboHIMosquito',
                            align: 'right',
                        },
                    ]
                },
            ]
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
            permission: 'EpidemicMonitoring.InfectionVector.GetPaged',
            onClick: () => {
                handlerPrint();
            }
        },
        {
            title: 'exportExcel',
            permission: 'EpidemicMonitoring.InfectionVector.GetPaged',
            onClick: () => {
                handlerExcel();
            }
        },
    ];
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportVectorSummaryDetailApiResourceService.exportExcelReport(
                {
                    body: {
                        ...mainStore.searchFormRef?.getFieldsValue()
                    }
                }, {
                responseType: 'blob'
            }) as any;
            // const fileName = t('fileExcel.FileReportName');
            const fileName = 'Báo cáo điều tra vec-tơ.xlsx';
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
            const resultBlob = await ReportVectorSummaryDetailApiResourceService.printReport({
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
        <div className="div-vector-aggregate ">
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                textFilter={t('textFilter')}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('tab2BaoCao')}</span></div></>}
                searchForm={(f) => <InfectionVectorFilter />}
                hidePagination={true}
                fieldsNotReset={listFieldNotReset}
            ></OrdCrudPageTab>
        </div>)
}

export default ListVectorDetail
