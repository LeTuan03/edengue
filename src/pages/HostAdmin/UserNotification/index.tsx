import React from "react";
import { useStore } from "@ord-store/index";
import { useTranslation } from "react-i18next";
import PermissionUtil from "@ord-core/config/permissions/permission.util";
import { PERMISSION_APP } from "@ord-core/config/permissions";
import TableUtil from "@ord-core/utils/table.util";
import { NotificationDto } from "@api/my-shop/index.defs";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import dateUtil from "@ord-core/utils/date.util";
import { Space, Tag } from "antd";

import { UserNotificationCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { UserNotificationFilter } from "./UserNotificationFilter";
import { SystemNotificationsApiResourceService } from "@api/my-shop/SystemNotificationsApiResourceService";
import { PageBreadcrumb } from "@ord-components/common/page/PageBreadcrumb";
import { ReadOutlined } from "@ant-design/icons";

const UserNotifications: React.FC = () => {
    const { systemNotificationsReadStore: mainStore, sessionStore, reloadNotiStore } = useStore();
    const { t } = useTranslation("notification");
    const { t: tEnum } = useTranslation('enum');
    const policies = PermissionUtil.crudPermission(PERMISSION_APP.hostAdmin.notification);
    const columns = TableUtil.getColumns<NotificationDto>([
        {
            title: 'messageDate',
            dataIndex: 'sendDate',
            width: 120,
            render: (value) => {
                return <>{
                    value ?
                        dateUtil.toFormat(value, "DD/MM/YYYY HH:mm") : ""
                }</>
            }
        },
        {
            title: 'messageTitle',
            dataIndex: 'messageTitle',
            width: 300,
            render: value => {
                return <div> {value.substring(0, 150)}</div>
            }
        },
        {
            title: 'messageType',
            dataIndex: 'messageType',
            width: 120,
            render: value => tEnum('ComboEnum.NotificationTypeEnum.' + value)
        },
        {
            title: 'status',
            dataIndex: 'readStatus',
            width: 100,
            render: value => {
                return <>
                    {value == 'NEW' &&
                        <div><Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                            {tEnum('ComboEnum.NotificationReadStatusEnum.' + value)}
                        </Tag></div>}
                    {value == 'READ' &&
                        <div><Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
                            {tEnum('ComboEnum.NotificationReadStatusEnum.' + value)}
                        </Tag></div>}
                </>
            }
        },
    ], {
        actions: [
            {
                title: 'view',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                    SystemNotificationsApiResourceService.updateReadById({ id: d.id || "" })
                        .then(ret => {
                            if (ret.isSuccessful) { mainStore.refreshGridData(); }
                        })
                },
            },
            {
                title: 'edit',
                content: (d: any) => (<div>
                    <Space>
                        <ReadOutlined style={{ marginLeft: '5px', marginRight: '5px', color: '#2D336B' }} />
                        {tEnum('ComboEnum.NotificationReadStatusEnum.READ')}
                    </Space>
                </div>),
                onClick: (d) => {
                    SystemNotificationsApiResourceService.updateReadById({ id: d.id || "" })
                        .then(ret => {
                            if (ret.isSuccessful) {
                                mainStore.refreshGridData();
                                reloadNotiStore.setLoadNoti();
                            }
                        })
                },
                hiddenIf: (d) => {
                    return d.readStatus == "READ"
                }
            },
        ],
        ns: mainStore.getNamespaceLocale()
    })

    return (
        <>
            <div className="flex flex-wrap items-center leading-[1.8571428571] mb-[13px] gap-y-[15px] max-sm:flex-col">
                <PageBreadcrumb />
                <div className="flex items-center" style={{ fontSize: '24px', fontWeight: 700, color: '#000000' }}>
                    {t('pageTitle')}
                </div>
            </div>
            <OrdCrudPage stored={mainStore}
                hiddenTopAction
                columns={columns}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('pageTitle')}</span></div></>}
                initSearchFormData={{ userId: sessionStore.userId }}
                searchForm={f => <UserNotificationFilter />}
                entityForm={f => <UserNotificationCreateOrUpdateForm />}
            ></OrdCrudPage>
        </>)
        ;
}
export default UserNotifications;
