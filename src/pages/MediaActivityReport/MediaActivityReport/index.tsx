import React, { useEffect, useState } from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { MediaActivityReportCreateOrUpdateForm } from "./CreateOrUpdateForm";
import DateUtil from "@ord-core/utils/date.util";
import { MediaActivityReportFilter } from "../MediaActivityReportFilter";
import Utils from "@ord-core/utils/utils";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { useTranslation } from "react-i18next";
import { MediaActivityReportApiResourceService } from "@api/my-shop/MediaActivityReportApiResourceService";


const MediaActivityReport: React.FC = () => {
    const { mediaActivityReportStore: mainStore, sessionStore } = useStore();
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    const user = sessionStore.appSession.user;
    const { t } = useTranslation('media-activity-report');
    const { t:tEnum } = useTranslation("enum");
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'activityDate',
            dataIndex: 'activityDate',
            width: 120,
            render: value => DateUtil.toFormat(value, "DD/MM/YYYY"),
        },
        {
            dataIndex: 'communeName',
            title: 'commune',
            width: 120
        },
        {
            dataIndex: 'type',
            title: 'type',
            width: 120,
            render: value => {
                return value == 'EDENGUE' ? tEnum('ComboEnum.MediaActivityReportTypeEnum.EDENGUE')
                    : (value == 'OTHER' ? tEnum('ComboEnum.MediaActivityReportTypeEnum.OTHER') : '')
            },
        },
        {
            dataIndex: 'mode',
            title: 'mode',
            width: 120,
            render: value => {
                return value == 'SPEAKER' ? tEnum('ComboEnum.MediaActivityReportModeEnum.SPEAKER')
                    : (value == 'DIRECT' ? tEnum('ComboEnum.MediaActivityReportModeEnum.DIRECT') : '')
            },
        },
        {
            dataIndex: 'notes',
            title: 'notes',
            width: 120
        }
    ], {
        actions: [
            {
                title: 'view',
                permission: 'ActivityMonitoring.MediaCampaignManagement',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'ActivityMonitoring.MediaCampaignManagement.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'ActivityMonitoring.MediaCampaignManagement.Remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                }
            }
        ],
        ns: mainStore.getNamespaceLocale()
    });

    const topActions: IActionBtn[] = [
        {
            title: 'exportExcel',
            permission: 'ActivityMonitoring.MediaCampaignManagement.CreateOrUpdate',
            onClick: () => {
                handlerExcel().then();
            }
        },
        {
            title: 'addNew',
            permission: 'ActivityMonitoring.MediaCampaignManagement.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            }
        },
    ];
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await MediaActivityReportApiResourceService.exportExcelReport(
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

    return (
        <>
            <OrdCrudPage stored={mainStore}
                topActions={topActions}
                columns={columns}
                fieldsNotReset={listFieldNotReset}
                searchForm={(f) => <MediaActivityReportFilter />}
                entityForm={form => <MediaActivityReportCreateOrUpdateForm />}
            ></OrdCrudPage>
        </>)
        ;
}
export default (MediaActivityReport);

