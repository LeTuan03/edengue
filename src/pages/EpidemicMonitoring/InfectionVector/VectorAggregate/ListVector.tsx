import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Space, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import { MenuProps } from "antd/lib";
import { ImportOutlined } from "@ant-design/icons";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import {
    VectorAggregateCreateOrUpdateForm
} from "@pages/EpidemicMonitoring/InfectionVector/VectorAggregate/CreateOrUpdateForm";
import DateUtil from "@ord-core/utils/date.util";
import { ReportPagedViewDto } from "@api/my-shop/index.defs";
import ImportVectorAggregateModal from "@pages/EpidemicMonitoring/InfectionVector/VectorAggregate/Import/ImportVectorAggregateModal";
import { ReportVectorSummaryApiResourceService } from "@api/my-shop/ReportVectorSummaryApiResourceService";
import { ReportStatusCell } from "@pages/EpidemicMonitoring/ReportStatusCell";
import Utils from "@ord-core/utils/utils";
import { InfectionVectorFilter } from "../InfectionVectorFilter";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";

const ListVector: React.FC = () => {
    const { reportVectorSummaryStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('aggregate-infection-vector');
    const [titleList, setTitleList] = useState<string>('Danh sách báo cáo');
    const user = sessionStore.appSession.user;
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'Province',
            dataIndex: 'provinceName',
            width: 150,
        },
        // {
        //     title: 'District',
        //     dataIndex: 'districtName',
        //     width: 150,
        // },
        {
            title: 'Commune',
            dataIndex: 'communeName',
            width: 150,
        },
        {
            title: 'report',
            dataIndex: 'name',
            width: 250
        },
        {
            dataIndex: 'dateOfInvestigation',
            title: 'dateOfInvestigation',
            width: 120,
            render: (value, dto) => {
                return DateUtil.showWithFormat(value, 'dd/MM/yyyy');
            },
        },
        {
            dataIndex: 'startDate',
            title: 'updateDate',
            width: 150,
            render: (value, dto) => {
                return DateUtil.showWithFormat(value, 'dd/MM/yyyy HH:mm');
            }
        },
        {
            dataIndex: 'creatorUserName',
            title: 'creatorUserName',
            width: 150,
        },
        {
            dataIndex: 'status',
            title: 'status',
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
                title: 'edit',
                permission: 'EpidemicMonitoring.InfectionVector.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportVectorSummaryApiResourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openUpdateModal(ret);
                    });
                },
                hiddenIf: (d: ReportPagedViewDto) => {
                    return d.creatorUserName != user?.username && !user?.isSuperAdmin;
                },
            },
            {
                title: 'view',
                permission: 'EpidemicMonitoring.InfectionVector.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportVectorSummaryApiResourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
            },
            {
                title: 'exportExcel',
                permission: 'EpidemicMonitoring.InfectionVector.CreateOrUpdate',
                onClick: (d: any) => {
                    exportExcel(d)
                },
            },
            // {
            //     title: 'printReport',
            //     permission: 'EpidemicMonitoring.InfectionVector.CreateOrUpdate',
            //     onClick: (d: any) => {
            //         handlerPrintById(d)
            //     },
            // },
            {
                title: 'remove',
                permission: 'EpidemicMonitoring.InfectionVector.Remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                },
                hiddenIf: (d: ReportPagedViewDto) => {
                    return d.creatorUserName != user?.username && !user?.isSuperAdmin;
                },
            }

        ],
        ns: mainStore.getNamespaceLocale()
    });
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);
    const exportExcel = async (d: any) => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportVectorSummaryApiResourceService.exportExcelById({
                id: d.id
            }, {
                responseType: 'blob'
            }) as any;
            // const fileName = t('fileExcel.FileName');
            const fileName = 'Báo cáo điều tra vec-tơ.xlsx';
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
            const resultBlob = await ReportVectorSummaryApiResourceService.printReportById({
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
            permission: 'EpidemicMonitoring.InfectionVector.CreateOrUpdate',
            onClick: () => {
                setOpenImportModal(true);
            }
        },
        {
            title: 'addNew',
            permission: 'EpidemicMonitoring.InfectionVector.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            },
        }
    ];
    const [openImportModal, setOpenImportModal] = useState(false);
    const onCloseImport = () => {
        setOpenImportModal(false);
        mainStore.refreshGridData();
    }
    return (
        <div className="div-aggregate-outbreak">
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                textFilter={t('textFilter')}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('tab1DanhSachBaoCao')}</span></div></>}
                searchForm={(f) => <InfectionVectorFilter />}
                entityForm={form => <VectorAggregateCreateOrUpdateForm />}
                fieldsNotReset={listFieldNotReset}
            ></OrdCrudPageTab>
            <ImportVectorAggregateModal isVisible={openImportModal} onClose={onCloseImport} />
        </div>)
}

export default ListVector
