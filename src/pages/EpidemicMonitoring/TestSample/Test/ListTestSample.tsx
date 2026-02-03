import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Space, TableColumnsType, Tooltip } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import { MenuProps } from "antd/lib";
import { ImportOutlined } from "@ant-design/icons";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { EpidemicMonitoringFilter } from "../../EpidemicMonitoringFilter";
import DateUtil from "@ord-core/utils/date.util";
import { ReportPagedViewTreeDto, StatusReportEnum } from "@api/my-shop/index.defs";
import { ReportStatusCell } from "@pages/EpidemicMonitoring/ReportStatusCell";
import Utils from "@ord-core/utils/utils";
import { TestSampleCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { ReportTestSampleApiResourceService } from "@api/my-shop/ReportTestSampleApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import ImportTestSampleModal from "./Import/ImportTestSampleModal";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import ListTestSampleDetailModal from "./ListTestSampleDetailModal";

const ListTestSample: React.FC = () => {
    const { reportTestSampleStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('test-sample');
    const user = sessionStore.appSession.user;
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'region',
            dataIndex: 'name',
            align: 'left',
            width: 200,
            render: (value, dto) => {
                return <Tooltip title={t('doubleClick')} mouseEnterDelay={0.5} placement="topLeft">
                    <div style={{ cursor: "pointer" }} className={dto.level > 2 || dto.isLeaf ? "leaf" : ""}>
                        {dto.level == 1 && <span>{value}</span>}
                        {dto.level == 2 && <span className="ml-5">{value}</span>}
                        {dto.level == 3 && <span className="ml-10">{value}</span>}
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
                return <div className={dto.level > 2 || dto.isLeaf ? "leaf" : ""}>
                    {dto.isLeaf && dto.status == StatusReportEnum.UPDATED &&
                        <a style={{ cursor: "pointer" }} onClick={() => viewLeaf(dto)} type={'text'}>
                            {dto.reportName}
                        </a>
                    }
                    {dto.isLeaf && dto.status != StatusReportEnum.UPDATED &&
                        <div>{dto.reportName}</div>
                    }
                    {!dto.isLeaf &&
                        <a style={{ cursor: "pointer" }} onClick={() => viewNode(dto)} type={'text'}>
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
                return <div className={dto.level > 2 || dto.isLeaf ? "leaf" : ""}>{DateUtil.showWithFormat(value, 'dd/MM/yyyy HH:mm')}</div>;
            }
        },
        {
            dataIndex: 'creatorUserName',
            title: 'creatorUserName',
            align: 'left',
            width: 150,
            render: (value, dto) => {
                return <div className={dto.level > 2 || dto.isLeaf ? "leaf" : ""}>
                    {dto.creatorUserName}
                </div>
            }
        },
        {
            dataIndex: 'status',
            title: 'status',
            align: 'left',
            width: 150,
            render: (value, dto) => {
                return <>
                    <ReportStatusCell status={value} />
                </>
            }
        }
    ], {
        actions: [
            {
                title: 'create',
                permission: 'EpidemicMonitoring.TestSample.CreateOrUpdate',
                onClick: (d: ReportPagedViewTreeDto) => {
                    const init = {
                        typeReport: d.typeReport,
                        year: d.year,
                        month: d.month,
                        week: d.week,
                        provinceCode: d.provinceCode,
                        districtCode: d.districtCode,
                        communeCode: d.communeCode,
                        provinceId: d.provinceId,
                        districtId: d.districtId,
                        communeId: d.communeId
                    }
                    mainStore.openCreateModal(init);
                },
                content: (record: any) => (
                    <Space>
                        <IconlyLight type={'action-edit.svg'} />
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
                permission: 'EpidemicMonitoring.TestSample.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportTestSampleApiResourceService.getById({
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
                title: 'view',
                permission: 'EpidemicMonitoring.TestSample.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportTestSampleApiResourceService.getById({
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
                title: 'exportExcel',
                permission: 'EpidemicMonitoring.TestSample.CreateOrUpdate',
                onClick: (d: any) => {
                    exportExcel(d)
                },
                hiddenIf: (d: ReportPagedViewTreeDto) => {
                    return !d.isLeaf || d.status == StatusReportEnum.NOT_UPDATED;
                },
            },
            {
                title: 'printReport',
                permission: 'EpidemicMonitoring.TestSample.CreateOrUpdate',
                onClick: (d: any) => {
                    handlerPrintById(d)
                },
                hiddenIf: (d: ReportPagedViewTreeDto) => {
                    return !d.isLeaf || d.status == StatusReportEnum.NOT_UPDATED;
                },
            },
            {
                title: 'remove',
                permission: 'EpidemicMonitoring.TestSample.Remove',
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
            ReportTestSampleApiResourceService.getById({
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
                districtCode: d.districtCode,
                provinceId: d.provinceId,
                districtId: d.districtId,
            }
            mainStore.openCreateModal(init);
        }
    };

    const viewNode = (d: any) => {
        setViewListReportDetailInput(d);
        setOpenListReportDetailModal(true);
    };

    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    const [openListReportDetailModal, setOpenListReportDetailModal] = useState(false);
    const [viewListReportDetailInput, setViewListReportDetailInput] = useState<any>(null);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);
    const items: MenuProps['items'] = [
        {
            label:
                <a onClick={() => setOpenImportModal(true)} type={'text'}>
                    <Space>
                        <ImportOutlined />
                        {t('actionBtn.importExcel')}
                    </Space>
                </a>,
            key: '0',
        }
    ];

    const topActions: IActionBtn[] = [
        {
            title: 'importExcel',
            permission: 'EpidemicMonitoring.TestSample.CreateOrUpdate',
            onClick: () => {
                setOpenImportModal(true);
            }
        },
        {
            title: 'addNew',
            permission: 'EpidemicMonitoring.TestSample.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            },
        }
    ];
    const onChangeMonth = (d: any) => {
    }
    const onExpand = async (d: any) => {
        return await ReportTestSampleApiResourceService.getDataExpand({ body: d })
    }
    const [openImportModal, setOpenImportModal] = useState(false);
    const exportExcel = async (d: any) => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportTestSampleApiResourceService.exportExcelById({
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
            const resultBlob = await ReportTestSampleApiResourceService.printReportById({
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
        <>
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                textFilter={t('textFilter')}
                contentTopTable={<>
                    <div className="mt-2 mb-5"><span
                        className={"text-primary font-bold"}>{t('tab1DanhSachBaoCao')}</span></div>
                </>}
                searchForm={(f) => <EpidemicMonitoringFilter isShowCommune={false} />}
                entityForm={form => <TestSampleCreateOrUpdateForm />}
                onSearch={(d) => onChangeMonth(d)}
                fieldsNotReset={listFieldNotReset}
                onExpand={(d) => onExpand(d)}
            ></OrdCrudPageTab>
            <ImportTestSampleModal isVisible={openImportModal} onClose={onCloseImport} />
            <ListTestSampleDetailModal isVisible={openListReportDetailModal} input={viewListReportDetailInput} onClose={onCloseListReportDetailModal} />
        </>)
}

export default ListTestSample
