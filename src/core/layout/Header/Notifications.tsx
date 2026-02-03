import {Badge, Button, Divider, Dropdown, MenuProps, Modal, Space, Spin} from "antd";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {CloseOutlined, MailOutlined} from "@ant-design/icons";
import DateUtil from "@ord-core/utils/date.util";
import {useNavigate} from "react-router-dom";
import {useStore} from "@ord-store/index";
import {SystemNotificationsApiResourceService} from "@api/my-shop/SystemNotificationsApiResourceService";
import {EnumUserSettingDtoThem, NotificationReadStatusEnum, NotificationUserDto} from "@api/my-shop/index.defs";
import type {MenuTheme} from "antd/es/menu/MenuContext";
import {reaction} from "mobx";
import {observer} from "mobx-react-lite";
import Utils from "@ord-core/utils/utils";

export const Notifications = observer(() => {
    const [t] = useTranslation('notification');
    const {sessionStore, reloadNotiStore} = useStore();
    const [options, setOptions] = useState<NotificationUserDto[]>();
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [totalNew, setTotalNew] = useState<any>(0);
    const [data, setData] = useState<NotificationUserDto>();
    const navigate = useNavigate();
    const [theme, setTheme] = useState<MenuTheme>("light");

    useEffect(() => {
        if (sessionStore.appSession.theme === EnumUserSettingDtoThem.LIGHT) {
            setTheme('light');
        } else if (sessionStore.appSession.theme === EnumUserSettingDtoThem.DARK) {
            setTheme('dark');
        }
    }, [sessionStore]);


    const fetchOptions = async () => {
        try {
            const response = await SystemNotificationsApiResourceService.getByCurrentUser();
            if (response.isSuccessful) {
                setOptions(response.data?.notifications);
                setTotalNew(response.data?.totalNew || "");
            }
        } catch (error) {

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setLoading(false);
        if (sessionStore.isLogined) {
            fetchOptions().then();
        }

    }, [sessionStore.isLogined]);

    useEffect(() => {
        const disposer = reaction(
            () => reloadNotiStore.loadNoti,
            () => {
                if (sessionStore.isLogined) {
                    fetchOptions();
                }
            }
        );

        return () => disposer();
    }, []);

    const handleOk = () => {
        if (open && data?.readStatus != NotificationReadStatusEnum.READ) {
            SystemNotificationsApiResourceService.updateReadById({id: data?.id ?? ""})
                .then(async (d) => {
                    if (d.isSuccessful) {
                        fetchOptions().then();
                    }
                });
        }
        setOpen(false);
    };

    const headerNoMes: MenuProps['items'] = [
        {
            label: (
                <div className="flex flex-col w-[200px] text-center font-bold" style={{width: '100%'}}>
                    {t('noMes')}
                </div>
            ),
            key: -1,
        }
    ];
    const header: MenuProps['items'] = [
        {
            label: (
                <div className="flex flex-col w-[200px] text-center font-bold" style={{width: '100%'}}>
                    {t('notRead1')}{totalNew} {t('notRead2')}
                </div>
            ),
            key: -1,
        },
        {
            type: "divider"
        }
    ];
    const footer: MenuProps['items'] = [
        {
            label: (
                <div className="flex flex-col w-[200px] text-center font-bold" style={{width: '100%'}}>
                    {t('readAll')}
                </div>
            ),
            key: 99,
            onClick: () => {
                navigate('user/notifications')
            }
        }
    ];
    const items: MenuProps['items'] = options?.map((it, idx) => {
        return ({
            label: (
                <div className="flex flex-col " style={{padding: '0', width: '100%', position: 'relative'}}>
                    <div style={{position: 'absolute', right: '5px', top: '-5px'}}>
                        <Badge dot hidden={it?.readStatus != NotificationReadStatusEnum.NEW}></Badge>
                    </div>
                    <label style={{display: 'flex', overflowWrap: 'anywhere'}} className="font-semibold">
                        <MailOutlined style={{marginRight: '10px'}}/>
                        {(it.messageTitle != null && it.messageTitle.length > 90) ? `${it.messageTitle.substring(0, 90)}...` : it.messageTitle}
                    </label>
                    <label style={{
                        color: 'GrayText',
                        textAlign: 'end'
                    }}>{DateUtil.showWithFormat(it.sendDate, 'dd/MM/yyyy HH:mm')}</label>
                    <Divider style={{margin: '0 -10px', width: '106%'}}/>
                </div>
            ),
            key: idx,
            onClick: () => {
                setData(it)
                setOpen(true);
            }
        })
    }) ?? [];

    const total: MenuProps['items'] = [];
    if (items.length > 0) {
        total.push(...header);
        total.push(...items);
        total.push(...footer);
    } else {
        total.push(...headerNoMes);
    }

    return (<>
        {loading ? (<Spin></Spin>) : (
            <Dropdown menu={{items: total}} placement='bottomRight' trigger={['hover']}
                      overlayStyle={{minWidth: '300px', maxWidth: '300px', marginTop: '100px'}}>
                {(options != undefined && options.length > 0 && totalNew > 0) ? (
                    <Button className={'border-0'}>
                        <Badge count={totalNew} offset={[-5, 5]}>
                            <IconlyLight type={theme === 'light' ? 'Notification.svg' : 'Notification_white.svg'}
                                         width={36}></IconlyLight></Badge>
                    </Button>
                ) : (
                    <Button className={'border-0'}
                            icon={<IconlyLight type={theme === 'light' ? 'Notification.svg' : 'Notification_white.svg'}
                                               width={24}></IconlyLight>}>
                    </Button>
                )}
            </Dropdown>
        )}
        <Modal
            title={t('title.viewDetail')}
            open={open}
            onOk={handleOk}
            onCancel={handleOk}
            width={800}
            footer={
                <Button className='me-2' onClick={handleOk}>
                    <Space.Compact><Space><CloseOutlined className="me-1"/></Space>{t('cancelModal')}
                    </Space.Compact>
                </Button>
            }>
            <div>
                <p className={'font-semibold'} style={{fontSize: '25px'}}>{data?.messageTitle}</p>
                <p style={{
                    color: 'GrayText',
                    fontSize: '13px'
                }}>{t('sendDate')} {DateUtil.showWithFormat(data?.sendDate, 'dd/MM/yyyy HH:mm')}</p>
                {data?.messageBody != undefined &&
                    <div style={{margin: '10px 0 0 20px'}}
                         dangerouslySetInnerHTML={{__html: Utils.sanitizeHtml(data?.messageBody || "")}}></div>}
            </div>

        </Modal>
    </>)

});

export default Notifications;
