import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { EpidemicMonitoringFilter } from "../../EpidemicMonitoringFilter";
import { LargeScaleOutbreakCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { ReportPagedViewDto, UserTypeEnum } from "@api/my-shop/index.defs";
import DateUtil from "@ord-core/utils/date.util";
import { ReportStatusCell } from "@pages/EpidemicMonitoring/ReportStatusCell";
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import { ReportLargeScaleSummaryApiResourceService } from "@api/my-shop/ReportLargeScaleSummaryApiResourceService";
import Utils from "@ord-core/utils/utils";
import ImportLargeScaleModal from "./Import/ImportLargeScaleModal";

const ListReportLargeScaleOutbreak: React.FC = () => {
    const { reportLargeScaleSummaryStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('report-large-scale-outbreak');
    const user = sessionStore.appSession.user;
    const [openImportModal, setOpenImportModal] = useState(false);
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);

    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'Commune',
            dataIndex: 'communeName',
            align: 'left',
            width: 200,
            hidden: /*user?.userType != UserTypeEnum.DISTRICT &&*/ user?.userType != UserTypeEnum.PROVINCE && !user?.isSuperAdmin
        },
        {
            title: 'report',
            dataIndex: 'name',
            align: 'left',
            width: 200,
        },
        {
            dataIndex: 'startDate',
            title: 'updateDate',
            align: 'left',
            width: 150,
            render: (value, dto) => {
                return DateUtil.showWithFormat(value, 'dd/MM/yyyy HH:mm');
            }
        },
        {
            dataIndex: 'creatorUserName',
            title: 'creatorUserName',
            align: 'left',
            width: 150,
        },
        {
            title: 'organization',
            dataIndex: 'organization',
            align: 'left',
            width: 150,
        },
        {
            dataIndex: 'status',
            title: 'status',
            width: 150,
            align: 'left',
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
                permission: 'ActivityMonitoring.Outbreak.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportLargeScaleSummaryApiResourceService.getById({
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
                permission: 'ActivityMonitoring.Outbreak.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportLargeScaleSummaryApiResourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
            },
            {
                title: 'exportExcel',
                permission: 'ActivityMonitoring.Outbreak.CreateOrUpdate',
                onClick: (d: any) => {
                    exportExcel(d)
                },
            },
            {
                title: 'printReport',
                permission: 'ActivityMonitoring.Outbreak.CreateOrUpdate',
                onClick: (d: any) => {
                    handlerPrintById(d)
                },
            },
            {
                title: 'remove',
                permission: 'ActivityMonitoring.Outbreak.Remove',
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
    const exportExcel = async (d: any) => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportLargeScaleSummaryApiResourceService.exportExcelById({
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
            const resultBlob = await ReportLargeScaleSummaryApiResourceService.printReportById({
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
    const topActions: IActionBtn[] = [
        {
            title: 'importExcel',
            permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
            onClick: () => {
                setOpenImportModal(true);
            }
        },
        {
            title: 'addNew',
            permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            },
        }
    ];
    const onCloseImport = () => {
        setOpenImportModal(false);
        mainStore.refreshGridData();
    }
    return (
        <div className="div-aggregate-outbreak">
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                fieldsNotReset={listFieldNotReset}
                textFilter={t('textFilterMonthWeek')}
                contentTopTable={<>
                    <div className="mt-2 mb-5"><span
                        className={"text-primary font-bold"}>{t('tab1DanhSachBaoCao')}</span></div>
                </>}
                searchForm={(f) => <EpidemicMonitoringFilter />}
                entityForm={form => <LargeScaleOutbreakCreateOrUpdateForm />}
            ></OrdCrudPageTab>
            <ImportLargeScaleModal isVisible={openImportModal} onClose={onCloseImport} />
        </div>)
}

export default ListReportLargeScaleOutbreak
