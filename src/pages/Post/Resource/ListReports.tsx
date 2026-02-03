import React, { useEffect, useState } from "react";
import { useStore } from "@ord-store/index";
import { Button, Checkbox, Space, TableColumnsType, Tag, Tooltip } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { ActivityMonitoringViewDto } from "@api/my-shop/index.defs";
import { checkPermissionUser } from "@ord-core/utils/auth.utils";
import SendNotificationModal from "./SendNotificationModal";
import uiUtils from "@ord-core/utils/ui.utils";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import utils from "@ord-core/utils/utils";
import { EpidemicMonitoringFilter } from "@pages/EpidemicMonitoring/EpidemicMonitoringFilter";

const ListReport: React.FC = () => {
    const { activityMonitoringReportStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation(mainStore.getNamespaceLocale());
    const user = sessionStore.appSession.user;
    const [sendNotiPermis, setSendNotiPermis] = useState<boolean>(false);
    const [openSendNotification, setOpenSendNotification] = useState<boolean>(false);
    const [lstChecked, setLstChecked] = useState<string[]>([]);
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);

    useEffect(() => {
        setListFieldNotReset(utils.getFieldNotRestByUser(user));
        setSendNotiPermis(checkPermissionUser(sessionStore.appSession, 'System.Notification.SendNotification'));
    }, []);

    const columns: TableColumnsType<ActivityMonitoringViewDto> = TableUtil.getColumns([
        {
            title: 'address',
            dataIndex: 'fullName',
            align: 'left',
            width: 200,
        },
        {
            title: 'notSend',
            width: 100,
            render: (_, record) => <>{record.notSend}/{record.totalMustSend}</>,
        },
        {
            title: 'reportNotSend',
            dataIndex: 'content',
            align: 'left',
            width: 400,
            render: (value, record) => {
                return <>{record?.notSend == 0 &&
                    <Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                        {t('reportDone')}
                    </Tag>}
                    {record?.notSend == record?.totalMustSend &&
                        <Tag className="min-w-[100px] text-center text-[#D70000] bg-[#FFE5E5]" bordered={false}>
                            {t('reportFail')}
                        </Tag>}
                    {record?.notSend < record?.totalMustSend && record?.notSend > 0 &&
                        value.map((x: string | undefined) => {
                            return (
                                <Tag key={x} className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE] mb-2" bordered={false}>
                                    {x}
                                </Tag>)
                        })
                    }
                </>
            },
        },
        {
            title: 'action',
            align: 'center',
            width: 60,
            render: (value, record) => {
                return <>
                    {record?.notSend != 0 &&
                        <div>
                            <Tooltip placement="top" title={t('sendNotification')}>
                                <Button type='primary' style={{ height: 30 }}
                                    onClick={() => {
                                        setLstChecked([record.communeId]);
                                        setOpenSendNotification(true);
                                    }}
                                    icon={<>
                                        <IconlyLight width={22} type={'Notification_white.svg'} />
                                    </>}>
                                </Button>
                            </Tooltip>
                        </div>
                    }
                </>
            },
            hidden: !sendNotiPermis
        }
    ], {
        // actions: [],
        ns: mainStore.getNamespaceLocale()
    });

    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
    const rowSelection = {
        selectedRowKeys,
        onChange: (selectedKeys: React.Key[], selectedRows: any[]) => {
            setSelectedRowKeys(selectedKeys.map(String));
            setSelectedRowIds(selectedRows.map(row => row.communeId));
        },
    };
    const sendByCheckBox = () => {
        if (selectedRowIds.length <= 0) {
            uiUtils.showError(t('checkToSend'));
            return
        }
        setLstChecked(selectedRowIds)
        setOpenSendNotification(true);
    }
    const onChangePageResult = () => {
        setLstChecked([])
        setSelectedRowIds([]);
    }

    return (
        <div className="div-aggregate-outbreak">
            <OrdCrudPageTab stored={mainStore}
                columns={columns}
                textFilter={t('textFilterMonthWeek')}
                contentTopTable={
                    <div style={{ display: "flex", justifyContent: "space-between", width: '100%' }}>
                        <span className={"text-primary font-bold"}>{t('pageTitle')}</span>
                        {sendNotiPermis && <Button type="primary" onClick={sendByCheckBox}> {t('sendNotification')}</Button>}
                    </div>
                }
                searchForm={(f) => <EpidemicMonitoringFilter requiredMonthWeek />}
                fieldsNotReset={listFieldNotReset}
                rowSelection={rowSelection}
                onChangePageResult={onChangePageResult}
                initSearchFormData={{
                    year: new Date().getFullYear(),
                    typeReport: 'MONTH',
                    month: (new Date().getMonth() + 1),
                }}
            ></OrdCrudPageTab>
            <SendNotificationModal open={openSendNotification} onClose={() => setOpenSendNotification(false)}
                lstCommune={lstChecked} titleDefault="titleDefaultReport"></SendNotificationModal>
        </div>)
}

export default ListReport
