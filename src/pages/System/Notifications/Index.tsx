import {Button, Form, Modal, Space, TableColumnsType} from "antd";
import {useStore} from "@ord-store/index";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPage from "@ord-components/crud/OrdCrudPage";
import {useTranslation} from "react-i18next";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import Utils from "@ord-core/utils/utils";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import OrdDateRangeInput from "@ord-components/forms/OrdDateRangeInput";
import DateUtil from "@ord-core/utils/date.util";
import {CloseOutlined, MessageOutlined} from "@ant-design/icons";
import {NotificationDto} from "@api/my-shop/index.defs";
import {useState} from "react";
import {IItemRoute, OrdBreadcrumb} from "@ord-components/common/page/PageBreadcrumb";
import uiUtils from "@ord-core/utils/ui.utils";
import {IsReadStatusCounter} from "./IsActiveStatusCounter";
import React from "react";
import {HotkeysProvider, useHotkeys} from "react-hotkeys-hook";
import {TextLineClampDisplay} from "@ord-components/common/TextLineClampDisplay";
import {SystemNotificationsApiResourceService} from "@api/my-shop/SystemNotificationsApiResourceService";

const Notification = () => {
    const {t} = useTranslation('system-notification');
    const {notificationStore: mainStore} = useStore();
    const [open, setOpen] = useState(false);
    const [data, setData] = useState<NotificationDto>();
    // Tạo phạm vi hotkey ngẫu nhiên
    const scopeId = React.useMemo(() => `appModalNotification-${Utils.randomString(16)}`, []);
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: t('creationTime'),
            dataIndex: 'creationTime',
            align: "center",
            width: 100,
            render: value => DateUtil.toFormat(value, "DD/MM/YYYY HH:mm"),
        },
        {
            dataIndex: 'title',
            title: t('contentTitle'),
            width: 200,
            render: (text) => <TextLineClampDisplay content={text}/>
        },
        {
            dataIndex: 'body',
            title: t('contentBody'),
            width: 200,
            render: value => {
                return <div
                    dangerouslySetInnerHTML={{__html: Utils.sanitizeHtml((value != null && value.length > 90) ? `${value.substring(0, 90)}...` : value)}}></div>
            },
        },
        {
            dataIndex: 'status',
            title: 'status',
            align: "center",
            render: value => {
                return <>
                    {value != 1 &&
                        <div
                            style={{
                                border: 'none',
                                background: '#FFE5E5',
                                color: '#F00',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                textAlign: 'center',
                                display: 'ruby'
                            }}>
                            {t('notRead')}
                        </div>}
                    {value == 1 &&
                        <div
                            style={{
                                border: 'none',
                                background: '#EFFFEF',
                                color: '#198519',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                textAlign: 'center',
                                display: 'ruby'
                            }}>
                            {t('read')}
                        </div>}
                </>
            },
            width: 100,
        },
    ], {
        actions: [
            {
                title: 'view',
                onClick: (d: NotificationDto) => {
                    setData(d);
                    setOpen(true);
                }
            },
        ],
        ns: mainStore.getNamespaceLocale()
    }, true);

    const handleOk = () => {
        SystemNotificationsApiResourceService.updateReadById({id: data?.id ?? ""}).then(async (d) => {
            if (d.isSuccessful) {
                setOpen(false);
                mainStore.searchFormRef?.setFieldValue('onSearchBeginning', Number(new Date()))
                mainStore.refreshGridData();
                // uiUtils.showSuccess(t('readSuccess'))
            } else {
                uiUtils.showError(d.errorTranslate)
            }
        });
    };
    const handleCancel = () => {
        setOpen(false);
    };
    const readDone = () => {
        // updateReadAll
        SystemNotificationsApiResourceService.updateReadAll().then(async (d) => {
            if (d.isSuccessful) {
                mainStore.searchFormRef?.setFieldValue('onSearchBeginning', Number(new Date()))
                mainStore.refreshGridData();
                uiUtils.showSuccess(t('readSuccess'))
            } else {
                uiUtils.showError(d.errorTranslate)
            }
        });
    };
    useHotkeys('F10', (event) => {
        if (open) {
            handleOk();
            event.preventDefault();
        }
    }, {scopes: [scopeId], enableOnFormTags: true});
    const itemsRoute: IItemRoute[] = [
        {
            title: 'menu.admin',
            route: '/admin/users'
        }
    ]
    return (<>
        <div className="flex flex-wrap items-center justify-between mb-3">
            <OrdBreadcrumb mainTitle={t('notification')} itemsRoute={itemsRoute}></OrdBreadcrumb>
            <div className="flex items-center">
                <Space wrap>
                    <Button type="primary" onClick={readDone}><MessageOutlined/>{t('readDone')}</Button>
                </Space>
            </div>
        </div>
        <OrdCrudPage stored={mainStore}
                     hiddenTopAction={true}
                     columns={columns}
                     searchForm={(f) => <>
                         <ColSpanResponsive span={8}>
                             <Form.Item name='rangeDate'
                             >
                                 <OrdDateRangeInput allowEq labelMode={'fromToLabel'}
                                                    notAllowFuture
                                 />
                             </Form.Item>
                         </ColSpanResponsive>
                         <SearchFilterText placeHolder={t('placehold')} span={10}/>
                     </>}
                     contentTopTable={<IsReadStatusCounter
                         getCountApi={SystemNotificationsApiResourceService.getCount}/>}
        ></OrdCrudPage>
        <HotkeysProvider initiallyActiveScopes={[scopeId]}>
            <Modal
                title={t('notification')}
                open={open}
                onOk={handleOk}
                onCancel={handleOk}
                width={800}
                footer={<>
                    <Button className='me-2' onClick={handleOk}>
                        <Space.Compact><Space><CloseOutlined className="me-1"/></Space>{t('cancelModal')}
                        </Space.Compact>
                    </Button>
                </>
                }>
                <div>
                    <p className={'font-semibold'} style={{fontSize: '25px'}}>{t('titleName')}{data?.messageTitle}</p>
                    <p style={{
                        color: 'GrayText',
                        fontSize: '13px'
                    }}>{t('sendDate')} {DateUtil.showWithFormat(data?.messageDate, 'dd/MM/yyyy HH:mm')}</p>
                    {data?.messageBody != undefined && <div style={{margin: '10px 0 0 20px'}}
                                                            dangerouslySetInnerHTML={{__html: Utils.sanitizeHtml(data?.messageBody)}}></div>}
                </div>

            </Modal>
        </HotkeysProvider>
    </>)
};
export default Notification;

export const useSelectRead = (): SelectDataSource => {
    const {t} = useTranslation('system-notification');
    const key = 'FilterIsRead';

    return useSelectDataSource(key, async () => {
        return [{
            value: 1,
            label: t('read'),
            fts: Utils.toLowerCaseNonAccentVietnamese(t('read'))
        }, {
            value: 0,
            label: t('notRead'),
            fts: Utils.toLowerCaseNonAccentVietnamese(t('notRead'))
        }];
    });
};




