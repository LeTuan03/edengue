import {useTranslation} from "react-i18next";
import {useStore} from "@ord-store/index";
import DateUtil from "@ord-core/utils/date.util";
import {useEffect, useState} from "react";
import Utils from "@ord-core/utils/utils";

export const UserNotificationCreateOrUpdateForm = () => {
    const {t} = useTranslation('notification');
    const {systemNotificationsReadStore: mainStore} = useStore();
    const [data, setData] = useState<any>();
    useEffect(() => {
        setData(mainStore.createOrUpdateModal.entityData)
    }, [mainStore.createOrUpdateModal.mode])

    return (<div>
        <p className={'font-semibold'} style={{fontSize: '25px'}}>{data?.messageTitle}</p>
        <p style={{
            color: 'GrayText',
            fontSize: '13px'
        }}>{t('sendDate')} {DateUtil.showWithFormat(data?.sendDate, 'dd/MM/yyyy HH:mm')}</p>
        {data?.messageBody != undefined &&
            <div style={{margin: '10px 0 0 20px'}}
                 dangerouslySetInnerHTML={{__html: Utils.sanitizeHtml(data?.messageBody || "")}}></div>}
    </div>)
}
