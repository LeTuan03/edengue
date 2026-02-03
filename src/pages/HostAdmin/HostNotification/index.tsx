import React from "react";
import { useStore } from "@ord-store/index";
import { useTranslation } from "react-i18next";
import PermissionUtil from "@ord-core/config/permissions/permission.util";
import { PERMISSION_APP } from "@ord-core/config/permissions";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import dateUtil from "@ord-core/utils/date.util";
import { Space, Tag } from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";
import { NotificationFilter } from "./NotificationFilter";
import { NotificationCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { SystemNotificationsApiResourceService } from "@api/my-shop/SystemNotificationsApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import { NotificationDto, NotificationStatusEnum } from "@api/my-shop/index.defs";

const SystemNotifications: React.FC = () => {
    const { systemNotificationsStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation("notification");
    const { t: tEnum } = useTranslation('enum');
    const policies = PermissionUtil.crudPermission(PERMISSION_APP.hostAdmin.notification);
    const columns = TableUtil.getColumns<NotificationDto>([
        {
            title: 'messageDate',
            dataIndex: 'messageDate',
            width: 120,
            render: (value) => {
                return <>{
                    value ?
                        dateUtil.toFormat(value, "DD/MM/YYYY") : ""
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
            title: 'creator',
            dataIndex: 'userName',
            width: 120,
        },
        {
            title: 'status',
            dataIndex: 'status',
            width: 100,
            render: value => {
                return <>
                    {value == 'SENT' &&
                        <div><Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                            {tEnum('ComboEnum.NotificationStatusEnum.' + value)}
                        </Tag></div>}
                    {value == 'CREATED' &&
                        <div><Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
                            {tEnum('ComboEnum.NotificationStatusEnum.' + value)}
                        </Tag></div>}
                </>
            }
        },
    ], {
        actions: [
            {
                title: 'view',
                onClick: (d) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
                permission: policies.base
            },
            {
                title: 'edit',
                onClick: (d) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openUpdateModal(ret);
                    });
                },
                permission: policies.createOrUpdate,
                hiddenIf: (d: NotificationDto) => {
                    return d.status == NotificationStatusEnum.SENT || d.userId != sessionStore.userId
                }
            },
            {
                title: 'changeStatus',
                permission: 'System.Notification.SendNotification',
                hiddenIf: (d: NotificationDto) => {
                    return d.status == NotificationStatusEnum.SENT || d.userId != sessionStore.userId
                },
                content: (record: any) => {
                    return <>
                        <Space >
                            <CheckCircleOutlined style={{ marginLeft: '5px', marginRight: '5px', color: '#2D336B' }} />
                            {t('send')}
                        </Space>
                    </>
                },
                onClick: (d: any) => {
                    SystemNotificationsApiResourceService.sendById({ id: d.id || "" })
                        .then(ret => {
                            if (ret.isSuccessful) {
                                uiUtils.showSuccess(t('success'))
                                mainStore.refreshGridData()
                            } else {
                                uiUtils.showError(ret.errorTranslate)
                            }
                        });
                }
            },
            {
                title: 'remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                },
                permission: policies.remove,
                hiddenIf: (d: NotificationDto) => {
                    return d.status == NotificationStatusEnum.SENT || d.userId != sessionStore.userId
                }
            }
        ],
        ns: mainStore.getNamespaceLocale()
    })

    const topActions: IActionBtn[] = [
        {
            title: 'addNew',
            permission: policies.createOrUpdate,
            onClick: () => {
                mainStore.openCreateModal();
            },
        },
    ];
    const onEntitySavedSuccess = () => {
        mainStore.searchFormRef?.setFieldValue('onSearchBeginning', Number(new Date()));
    }
    return (
        <>
            <OrdCrudPage stored={mainStore}
                topActions={topActions}
                columns={columns}
                contentTopTable={<><div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('pageTitle')}</span></div></>}
                initSearchFormData={{ createUserId: sessionStore.userId }}
                searchForm={f => <NotificationFilter />}
                entityForm={f => <NotificationCreateOrUpdateForm />}
                onEntitySavedSuccess={() => onEntitySavedSuccess()}
            ></OrdCrudPage>
        </>)
        ;
}
export default SystemNotifications;
