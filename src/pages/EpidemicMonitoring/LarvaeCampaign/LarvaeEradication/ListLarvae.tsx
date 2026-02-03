import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Space, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import DateUtil from "@ord-core/utils/date.util";
import { LarvaeCampaignTemplateModeEnum, ReportPagedViewDto, UserTypeEnum } from "@api/my-shop/index.defs";
import { ReportStatusCell } from "@pages/EpidemicMonitoring/ReportStatusCell";
import { ReportLarvaeCampaignApiResourceService } from "@api/my-shop/ReportLarvaeCampaignApiResourceService";
import Utils from "@ord-core/utils/utils";
import { InfectionVectorFilter } from "@pages/EpidemicMonitoring/InfectionVector/InfectionVectorFilter";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import ImportLarvaeCampaignModal from "./Import/ImportLarvaeCampaignModal";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { LarvaeEradicationCreateOrUpdateForm } from "./CreateOrUpdateForm";
import utils from "@ord-core/utils/utils";

const ListLarvae: React.FC = () => {
    const { reportLarvaeCampaignStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('report-larvae-vector');
    const { t: tEnum } = useTranslation('enum');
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
            width: 200,
        },
        {
            title: 'campaignType',
            dataIndex: 'campaignType',
            width: 150,
            render: (value, dto) => {
                return utils.isNullOrEmpty(value) ? '' : tEnum('ComboEnum.LarvaeCampaignTypeEnum.' + value);
            }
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
            width: 100,
        },
        {
            dataIndex: 'status',
            title: 'status',
            width: 100,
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
                permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportLarvaeCampaignApiResourceService.getById({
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
                permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
                onClick: (d: any) => {
                    ReportLarvaeCampaignApiResourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
            },
            {
                title: 'exportExcel',
                permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
                onClick: (d: any) => {
                    exportExcel(d, LarvaeCampaignTemplateModeEnum.CD1)
                }, content: (d: any) => (<div>
                    <Space>
                        <IconlyLight type={'action-download.svg'} />
                        {t('actionBtn.exportExcel')} {t('cd1ShortTitle')}
                    </Space>
                </div>)
            },
            {
                title: 'exportExcel',
                permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
                onClick: (d: any) => {
                    exportExcel(d, LarvaeCampaignTemplateModeEnum.CD2)
                }, content: (d: any) => (<div>
                    <Space>
                        <IconlyLight type={'action-download.svg'} />
                        {t('actionBtn.exportExcel')} {t('cd2ShortTitle')}
                    </Space>
                </div>)
            },
            {
                title: 'exportExcel',
                permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
                onClick: (d: any) => {
                    exportExcel(d, LarvaeCampaignTemplateModeEnum.CD3)
                }, content: (d: any) => (<div>
                    <Space>
                        <IconlyLight type={'action-download.svg'} />
                        {t('actionBtn.exportExcel')} {t('cd3ShortTitle')}
                    </Space>
                </div>)
            },
            {
                title: 'printReport',
                permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
                onClick: (d: any) => {
                    handlerPrintById(d, LarvaeCampaignTemplateModeEnum.CD1)
                }, content: (d: any) => (<div>
                    <Space>
                        <IconlyLight type={'action-printer.svg'} />
                        {t('actionBtn.printReport')} {t('cd1ShortTitle')}
                    </Space>
                </div>)
            },
            {
                title: 'printReport',
                permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
                onClick: (d: any) => {
                    handlerPrintById(d, LarvaeCampaignTemplateModeEnum.CD2)
                }, content: (d: any) => (<div>
                    <Space>
                        <IconlyLight type={'action-printer.svg'} />
                        {t('actionBtn.printReport')} {t('cd2ShortTitle')}
                    </Space>
                </div>)
            },
            
            {
                title: 'printReport',
                permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
                onClick: (d: any) => {
                    handlerPrintById(d, LarvaeCampaignTemplateModeEnum.CD3)
                },
                content: (d: any) => (<div>
                    <Space>
                        <IconlyLight type={'action-printer.svg'} />
                        {t('actionBtn.printReport')} {t('cd3ShortTitle')}
                    </Space>
                </div>)
            },
            {
                title: 'remove',
                permission: 'ActivityMonitoring.Larvae.Remove',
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
            permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
            onClick: () => {
                setOpenImportModal(true);
            }
        },
        {
            title: 'addNew',
            permission: 'ActivityMonitoring.Larvae.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            },
        }
    ];
    const [openImportModal, setOpenImportModal] = useState(false);
    const exportExcel = async (d: any, mode: LarvaeCampaignTemplateModeEnum) => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportLarvaeCampaignApiResourceService.exportExcelById({
                body: {
                    id: d.id,
                    mode: mode
                }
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
    const handlerPrintById = async (d: any, mode: LarvaeCampaignTemplateModeEnum) => {
        uiUtils.setBusy();
        try {
            const resultBlob = await ReportLarvaeCampaignApiResourceService.printReportById({
                body: {
                    id: d.id,
                    mode: mode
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
    const onCloseImport = () => {
        setOpenImportModal(false);
        mainStore.refreshGridData();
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
                searchForm={(f) => <InfectionVectorFilter />}
                entityForm={form => <LarvaeEradicationCreateOrUpdateForm />}
                fieldsNotReset={listFieldNotReset}
            ></OrdCrudPageTab>
            <ImportLarvaeCampaignModal isVisible={openImportModal} onClose={onCloseImport} />
        </>)
}

export default ListLarvae
