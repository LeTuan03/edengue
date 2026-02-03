import React from "react";
import { SearchFilterText } from "@ord-components/forms/search/SearchFilterText";
import { Form, Input } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import { useTranslation } from "react-i18next";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import OrdDateRangeInput from "@ord-components/forms/OrdDateRangeInput";
import { useSelectNotificationType } from "@ord-components/forms/select/selectDataSource/useSelectNotificationType";
import { useSelectNotificationStatus } from "@ord-components/forms/select/selectDataSource/useSelectNotificationStatus";

export const NotificationFilter = (props: {
    placeHolder?: string;
}) => {
    const { t: tCommon } = useTranslation("common")
    const { t } = useTranslation(["notification"]);

    return (
        <>
            <ColSpanResponsive span={4}>
                <FloatLabel label={t('messageType')}>
                    <Form.Item name='messageType'>
                        <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')} allowClear
                            datasource={useSelectNotificationType()}></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={4}>
                <FloatLabel label={t('status')}>
                    <Form.Item name='status'>
                        <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')} allowClear
                            datasource={useSelectNotificationStatus()}></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('startDate')}>
                    <Form.Item name={'rangeDate'}>
                        <OrdDateRangeInput></OrdDateRangeInput>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8} style={{ marginTop: 28 }}>
                <SearchFilterText span={24} placeHolder={props.placeHolder} />
            </ColSpanResponsive>
            <Form.Item name={'createUserId'} hidden></Form.Item>
        </>
    )
}
