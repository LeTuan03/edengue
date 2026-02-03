import React, {useEffect, useState} from "react";
import {IActionBtn} from "@ord-components/crud/OrdCrudPage";
import {useStore} from "@ord-store/index";
import {Button, Space, Table, TableColumnsType, Tooltip} from "antd";
import {useTranslation} from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import {EpidemicMonitoringFilter} from "../../EpidemicMonitoringFilter";
import {AggregateCaseCreateOrUpdateForm} from "@pages/EpidemicMonitoring/DengueCase/AggregateCase/CreateOrUpdateForm";
import {ReportStatusCell} from "../../ReportStatusCell";
import DateUtil from "@ord-core/utils/date.util";
import {ReportCaseSummaryApiResourceService} from "@api/my-shop/ReportCaseSummaryApiResourceService";
import {ReportPagedViewTreeDto, StatusReportEnum, TypeReportEnum} from "@api/my-shop/index.defs";
import ImportAggregateCaseModal from "./ImportCase/ImportAggregateCaseModal";
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import Utils from "@ord-core/utils/utils";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import './CreateOrUpdateForm.scss';
import ListReportDetailModal from "./ListReportDetailModal";

const ListReport: React.FC = () => {
    const {reportCaseSummaryStore: mainStore, sessionStore} = useStore();
    const {t} = useTranslation('report-case-summary');
    const [openImportModal, setOpenImportModal] = useState(false);
    const [openListReportDetailModal, setOpenListReportDetailModal] = useState(false);
    const [viewListReportDetailInput, setViewListReportDetailInput] = useState<any>(null);
    const user = sessionStore.appSession.user;
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);

    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);

    const columns: TableColumnsType<any> = TableUtil.getColumns([
            {
                title: 'region',
                dataIndex: 'name',
                align: 'left',
                width: 200,
                render: (value, dto) => {
                    return <Tooltip title={t('doubleClick')} mouseEnterDelay={0.5} placement="topLeft">
                        <div style={{cursor: "pointer"}} className={dto.level >= 0 || dto.isLeaf ? "leaf" : ""}>
                            {dto.level == 1 && <span>{value}</span>}
                            {dto.level == 2 && <span className="ml-5">{value}</span>}
                        </div>
                    </Tooltip>
                }
            },
            {
                title: 'report',
                dataIndex: 'reportName',
                align: 'left',
                width: 250,
                render: (value, dto) => {
                    return <div className={dto.level >= 1 || dto.isLeaf ? "leaf" : ""}>
                        {dto.isLeaf && dto.status == StatusReportEnum.UPDATED &&
                            <a style={{cursor: "pointer"}} onClick={() => viewLeaf(dto)} type={'text'}>
                                {dto.reportName}
                            </a>
                        }
                        {dto.isLeaf && dto.status != StatusReportEnum.UPDATED &&
                            <div>{dto.reportName}</div>
                        }
                        {!dto.isLeaf &&
                            <a style={{cursor: "pointer"}} onClick={() => viewNode(dto)} type={'text'}>
                                {dto.reportName}
                            </a>
                        }
                    </div>;
                }
            },
            {
                dataIndex: 'reportDate',
                title: 'updateDate',
                width: 150,
                align: 'left',
                render: (value, dto) => {
                    return <div
                        className={dto.level >= 1 || dto.isLeaf ? "leaf" : ""}>{DateUtil.showWithFormat(value, 'dd/MM/yyyy HH:mm')}</div>;
                }
            },
            {
                title: 'reportStatus',
                width: 150,
                render: (value, dto: ReportPagedViewTreeDto) => {
                    return <>{((dto.level ?? 10) <= 1 && !dto.isLeaf) && <Tooltip title={<div>
                        <p>{t('reportNothing')}: {dto.totalNothing}</p>
                        {/*<p>{t('reportUpdating')}: {dto.totalUpdating}</p>*/}
                        <p>{t('reportDone')}: {dto.totalDone}</p>
                        <p>{t('reportMax')}: {dto.totalMax}</p>
                    </div>}
                    >
                        {dto.totalNothing}/{dto.totalDone}/{dto.totalMax}
                    </Tooltip>}</>
                },
            },
            {
                dataIndex: 'status',
                title: 'status',
                align: 'center',
                width: 150,
                render: (value, dto) => {
                    return <>
                        <ReportStatusCell status={value}/>
                    </>
                }
            }
        ],
        {
            actions: [
                {
                    title: 'create',
                    permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
                    onClick: (d: ReportPagedViewTreeDto) => {
                        const init = {
                            typeReport: d.typeReport,
                            year: d.year,
                            month: d.month,
                            week: d.week,
                            provinceCode: d.provinceCode,
                            provinceId: d.provinceId,
                            communeCode: d.communeCode,
                            communeId: d.communeId
                        }
                        mainStore.openCreateModal(init);
                    },
                    content: (record: any) => (
                        <Space>
                            <IconlyLight type={'action-edit.svg'}/>
                            {t('actionBtn.addNew')}
                        </Space>
                    ),
                    hiddenIf: (d: ReportPagedViewTreeDto) => {
                        if (!d.isLeaf) return true;
                        return d.status != StatusReportEnum.NOT_UPDATED;
                    },
                },
                {
                    title: 'edit',
                    permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
                    onClick: (d: any) => {
                        ReportCaseSummaryApiResourceService.getById({
                            id: d.id || ''
                        }).then(ret => {
                            mainStore.openUpdateModal(ret);
                        });
                    },
                    hiddenIf: (d: ReportPagedViewTreeDto) => {
                        if (!d.isLeaf || d.status == StatusReportEnum.NOT_UPDATED) return true;
                        return d.creatorUserName != user?.username && !user?.isSuperAdmin;
                    },
                },
                {
                    // CN_37_
                    title: 'view',
                    permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
                    onClick: (d: any) => {
                        ReportCaseSummaryApiResourceService.getById({
                            id: d.id || ''
                        }).then(ret => {
                            mainStore.openViewDetailModal(ret);
                        });
                    },
                    hiddenIf: (d: ReportPagedViewTreeDto) => {
                        return !d.isLeaf || d.status == StatusReportEnum.NOT_UPDATED;
                    },
                },
                {
                    //CN_38
                    title: 'exportExcel',
                    permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
                    onClick: (d: any) => {
                        exportExcel(d)
                    },
                    hiddenIf: (d: ReportPagedViewTreeDto) => {
                        return !d.isLeaf || d.status == StatusReportEnum.NOT_UPDATED;
                    },
                },
                // {
                //     //CN_39
                //     title: 'printReport',
                //     permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
                //     onClick: (d: any) => {
                //         handlerPrintById(d)
                //     },
                //     hiddenIf: (d: ReportPagedViewTreeDto) => {
                //         return !d.isLeaf || d.status == StatusReportEnum.NOT_UPDATED;
                //     },
                // },
                {
                    // CN_40
                    title: 'remove',
                    permission: 'EpidemicMonitoring.DengueCase.Remove',
                    onClick: (d) => {
                        mainStore.openRemoveById(d);
                    },
                    hiddenIf: (d: ReportPagedViewTreeDto) => {
                        if (!d.isLeaf || d.status == StatusReportEnum.NOT_UPDATED) return true;
                        return d.creatorUserName != user?.username && !user?.isSuperAdmin;
                    },
                }
            ],
            ns: mainStore.getNamespaceLocale()
        });

    const viewLeaf = (d: any) => {
        if (d.status == StatusReportEnum.UPDATED) {
            uiUtils.setBusy();
            ReportCaseSummaryApiResourceService.getById({
                id: d.id || ''
            }).finally(() => uiUtils.clearBusy())
                .then(ret => {
                    mainStore.openViewDetailModal(ret);
                });
        } else {
            const init = {
                typeReport: d.typeReport,
                year: d.year,
                month: d.month,
                week: d.week,
                provinceCode: d.provinceCode,
                communeCode: d.communeCode,
                provinceId: d.provinceId,
                communeId: d.communeId
            }
            mainStore.openCreateModal(init);
        }
    };

    const viewNode = (d: any) => {
        setViewListReportDetailInput(d);
        setOpenListReportDetailModal(true);
    };

    const reCalculate = async () => {
        uiUtils.setBusy();
        try {
            const result = await ReportCaseSummaryApiResourceService.calculateByAdmin({
                body: {...mainStore.searchDataState}
            }).then();
            if (result.isSuccessful) {
                uiUtils.showSuccess(t('success'))
            } else {
                uiUtils.showError(result.errorTranslate || "Error")
            }
        } catch (error) {
            uiUtils.showError(t('API call failed'))
        } finally {
            uiUtils.clearBusy();
        }
    };

    const topActions: IActionBtn[] = [

        {
            title: 'importExcel',
            permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
            onClick: () => {
                setOpenImportModal(true);
            }
        },
        // {
        //     permission: 'isSuperAdmin',
        //     content:
        //         <Button type="default" className="btn-other" style={{ width: 'auto' }} onClick={reCalculate}>
        //             <Space>
        //                 <IconlyLight width={22} type={'Reload.svg'} />
        //             </Space>
        //             {t('standardization')}
        //         </Button>
        // },
        {
            title: 'addNew',
            permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            },
        },

    ];
    const onChangeMonth = (d: any) => {
    }
    const onExpand = async (d: any) => {
        return await ReportCaseSummaryApiResourceService.getDataExpand({body: d})
    }
    const exportExcel = async (d: any) => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportCaseSummaryApiResourceService.exportExcelById({
                id: d.id
            }, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileName');
            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCatchError(t('errorDefaultMessage'))
        } finally {
            uiUtils.clearBusy();
        }
    }
    const handlerPrintById = async (d: any) => {
        uiUtils.setBusy();
        try {
            const resultBlob = await ReportCaseSummaryApiResourceService.printReportById({
                id: d.id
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
    const onCloseImport = () => {
        setOpenImportModal(false);
        mainStore.refreshGridData();
    }
    const onCloseListReportDetailModal = () => {
        setOpenListReportDetailModal(false);
    }
    return (
        <div className="div-aggregate-outbreak">
            <OrdCrudPageTab stored={mainStore}
                            topActions={topActions}
                            columns={columns}
                            textFilter={t('textFilterMonthWeek')}
                            fieldsNotReset={listFieldNotReset}
                            contentTopTable={<>
                                <div className="mt-2 mb-5"><span
                                    className={"text-primary font-bold"}>{t('tab1')}</span></div>
                            </>}
                            searchForm={(f) => <EpidemicMonitoringFilter
                                //onChange={(d) => mainStore.searchDataState = { ...d }}  //phục vụ nút Chuẩn hóa
                            />}
                            entityForm={form => <AggregateCaseCreateOrUpdateForm/>}
                            onSearch={(d) => onChangeMonth(d)}
                            onExpand={(d) => onExpand(d)}
            ></OrdCrudPageTab>
            <ImportAggregateCaseModal isVisible={openImportModal} onClose={onCloseImport}/>
            <ListReportDetailModal isVisible={openListReportDetailModal} input={viewListReportDetailInput}
                                   onClose={onCloseListReportDetailModal}/>

        </div>)
}

export default ListReport
