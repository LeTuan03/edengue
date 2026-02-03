import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import React from "react";
import { useTranslation } from "react-i18next";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import DateUtil from "@ord-core/utils/date.util";
import { LogCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { UserLogInfomationFilter } from "./UserLogInfomationFilter";
import { UserLogApiResourceService } from "@api/my-shop/UserLogApiResourceService";
import { PERMISSION_APP } from "@ord-core/config/permissions";
import Utils from "@ord-core/utils/utils";
import { Tag } from "antd/lib";

const UserLog: React.FC = () => {
    const { userLogStore: mainStore } = useStore();
    const { t } = useTranslation('userLog');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            dataIndex: 'userName',
            title: t('userName'),
            width: 80,
            sorter: true,
        },
        {
            dataIndex: 'endpoint',
            title: t('action'),
            width: 150,
        },
        {
            dataIndex: 'method',
            title: t('method'),
            width: 80,
        },
        {
            dataIndex: 'ipAddress',
            title: t('ipAddress'),
            width: 120,
        },
        {
            dataIndex: 'userAgent',
            title: t('userAgent'),
            width: 250,
        },
        {
            dataIndex: 'duration',
            title: t('duration'),
            width: 120,
            sorter: true,
            render: value => Utils.getDuration(value),
        },
        {
            dataIndex: 'success',
            title: t('status'),
            width: 100,
            render: (value) => (
                <>
                    {value ? (
                        <Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                            {t('success')}
                        </Tag>
                    ) : (
                        <Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
                            {t('failure')}
                        </Tag>
                    )}
                </>
            ),
        }
        ,

        {
            dataIndex: 'timestamp',
            title: t('timestamp'),
            width: 100,
            sorter: true,
            render: value => value ? DateUtil.toFormat(value, "DD/MM/YYYY HH:mm:ss") : "",
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: PERMISSION_APP.hostAdmin.userLog,
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
        ],
        ns: mainStore.getNamespaceLocale()
    });

    const topActions: IActionBtn[] = [
        {
            title: 'exportExcel',
            permission: PERMISSION_APP.hostAdmin.userLog,
            onClick: () => {
                handlerExcel().then();
            }
        },
    ];

    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await UserLogApiResourceService.exportExcelReport(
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
                searchForm={(f) => <UserLogInfomationFilter />}
                entityForm={form => <LogCreateOrUpdateForm />}

            ></OrdCrudPage>
        </>)
        ;
}
export default UserLog;
