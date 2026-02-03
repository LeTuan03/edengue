import React, { useEffect, useState } from "react";
import { useStore } from "@ord-store/index";
import { Button, TableColumnsType, Tooltip } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { ActivityMonitoringInterventionViewDto, NotInterveneOutBreakDto } from "@api/my-shop/index.defs";
import { checkPermissionUser } from "@ord-core/utils/auth.utils";
import SendNotificationModal from "./SendNotificationModal";
import uiUtils from "@ord-core/utils/ui.utils";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import utils from "@ord-core/utils/utils";
import dateUtil from "@ord-core/utils/date.util";
import { OutbreakApiResourceService } from "@api/my-shop/OutbreakApiResourceService";
import { VerifyOutbreakForm } from "@pages/EpidemicMonitoring/Outbreak/ListOutbreak/VerifyOutbreakForm";
import { EpidemicMonitoringFilter } from "@pages/EpidemicMonitoring/EpidemicMonitoringFilter";

const ListIntervene: React.FC = () => {
    const { activityMonitoringNotInterveneStore: mainStore, sessionStore } = useStore();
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

    const columns: TableColumnsType<ActivityMonitoringInterventionViewDto> = TableUtil.getColumns([
        {
            title: 'region',
            dataIndex: 'fullName',
            align: 'left',
            width: 300,
        },
        {
            title: 'outbreakNotIntervene',
            dataIndex: 'content',
            align: 'left',
            width: 400,
            render: (_, record: ActivityMonitoringInterventionViewDto) => (<div>
                {record.content != null && record.content.length > 0 &&
                    record.content.map((x: NotInterveneOutBreakDto) => {
                        return (
                            <div key={x.id}><a onClick={()=>onViewOutbreak(x)}>
                                {t('contentCode')} 
                            {x.code} - {t('contentHamlet')} {x.hamletName} - {t('contentDate')}
                            {dateUtil.showWithFormat(x.informationDate, 'dd/MM/yyyy')} - {t('contentCase')}
                            {x.totalCase} </a><br /></div>
                        )
                    })
                }
            </div>)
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
            hidden:!sendNotiPermis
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

    const onViewOutbreak= (d: any) => {
        OutbreakApiResourceService.getById({
            id: d.id || ''
        }).then(ret => {
            mainStore.openViewDetailModal(ret);
        });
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
                entityForm={form => <VerifyOutbreakForm />}
            ></OrdCrudPageTab>
            <SendNotificationModal open={openSendNotification} onClose={() => setOpenSendNotification(false)} 
                lstCommune={lstChecked} titleDefault="titleDefaultIntervention"></SendNotificationModal>

        </div>)
}

export default ListIntervene
