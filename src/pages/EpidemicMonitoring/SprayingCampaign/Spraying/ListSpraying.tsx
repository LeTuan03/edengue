import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import DateUtil from "@ord-core/utils/date.util";
import { ReportPagedViewDto } from "@api/my-shop/index.defs";
import { ReportStatusCell } from "@pages/EpidemicMonitoring/ReportStatusCell";
import { ReportSprayingCampaignApiResourceService } from "@api/my-shop/ReportSprayingCampaignApiResourceService";
import { SprayingCampaignCreateOrUpdateForm } from "./CreateOrUpdateForm";
import Utils from "@ord-core/utils/utils";
import { InfectionVectorFilter } from "@pages/EpidemicMonitoring/InfectionVector/InfectionVectorFilter";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import ImportSprayingCampaignModal from "./Import/ImportSprayingCampaignModal";

const ListSpraying: React.FC = () => {
    const { reportSprayingCampaignStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('spraying-campaign');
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
        //     width: 200
        // },
        {
            title: 'Commune',
            dataIndex: 'communeName',
            width: 200
        },
        {
            title: 'report',
            dataIndex: 'name',
            width: 200,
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
            width: 200,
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
                permission: 'ActivityMonitoring.Spraying.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportSprayingCampaignApiResourceService.getById({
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
                permission: 'ActivityMonitoring.Spraying.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportSprayingCampaignApiResourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
            },
            {
                title: 'exportExcel',
                permission: 'ActivityMonitoring.Spraying.CreateOrUpdate',
                onClick: (d: any) => {
                    exportExcel(d)
                },
            },
            {
                title: 'printReport',
                permission: 'ActivityMonitoring.Spraying.CreateOrUpdate',
                onClick: (d: any) => {
                    handlerPrintById(d)
                },
            },
            {
                title: 'remove',
                permission: 'ActivityMonitoring.Spraying.Remove',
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

    const topActions: IActionBtn[] = [
        {
            title: 'importExcel',
            permission: 'ActivityMonitoring.Spraying.CreateOrUpdate',
            onClick: () => {
                setOpenImportModal(true);
            }
        },
        {
            title: 'addNew',
            permission: 'ActivityMonitoring.Spraying.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            },
        }
    ];
    const [openImportModal, setOpenImportModal] = useState(false);
    const exportExcel = async (d: any) => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportSprayingCampaignApiResourceService.exportExcelById({
                id: d.id
            }, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileReportName');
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
            const resultBlob = await ReportSprayingCampaignApiResourceService.printReportById({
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
    const onCloseImport = () =>{
        setOpenImportModal(false);
        mainStore.refreshGridData();
    }
    return (
        <>
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                textFilter={t('textFilter')}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('tab1DanhSachBaoCao')}</span></div></>}
                searchForm={(f) => <InfectionVectorFilter />}
                entityForm={form => <SprayingCampaignCreateOrUpdateForm />}
                fieldsNotReset={listFieldNotReset}
            ></OrdCrudPageTab>
            <ImportSprayingCampaignModal isVisible={openImportModal} onClose={onCloseImport} />
        </>)
}

export default ListSpraying
