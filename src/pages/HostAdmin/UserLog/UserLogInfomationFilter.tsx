import { Button, Form, Input, Row, Select, Space, Tooltip } from "antd";
import { useTranslation } from "react-i18next";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, { useEffect, useRef, useState } from "react";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { debounce } from "lodash";
import { ISearchProp } from "@ord-components/forms/search/ISearchProp";
import OrdDateRangeInput from "@ord-components/forms/OrdDateRangeInput";
import dayjs from "dayjs";
interface SearchEpidemicMonitoringProp extends ISearchProp {
    onReset?: () => void;
}

export const UserLogInfomationFilter: React.FC<SearchEpidemicMonitoringProp> = (props: SearchEpidemicMonitoringProp) => {
    const form = Form.useFormInstance();
    const { t } = useTranslation(["userLog"]);
  

        // ✅ Set ngày hôm nay khi vào trang
        useEffect(() => {
            form.setFieldsValue({
                rangeDate: {
                    startDate: dayjs().startOf('day').toDate(),
                    endDate: dayjs().endOf('day').toDate()
                }
            });
        }, []);
    
    const btnSearch = useRef(null);
    const resetClick = () => {
        if (props.onReset) {
            props.onReset();
        }
        if (form) {
            form.setFieldValue('extendResetTick', Number(new Date()));
        }
    }

    return (
        <>
            <ColSpanResponsive span={3}>
                <FloatLabel label={t('searchText')}>
                    <Form.Item name='filter'>
                        <Input placeholder={t("Tên đăng nhập")}
                            allowClear
                            autoFocus />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={3}>
                <FloatLabel label={t('action')}>
                    <Form.Item name='endpoint'>
                        <Input placeholder={t("action")}
                            allowClear
                            autoFocus />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={3}>
                <FloatLabel label={t('status')}>
                    <Form.Item name="success">
                        <Select allowClear placeholder={t('status')}>
                            <Select.Option value={true}>{t('success')}</Select.Option>
                            <Select.Option value={false}>{t('failure')}</Select.Option>
                        </Select>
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

            <ColSpanResponsive span={6}>
                <Space style={{ marginTop: 28 }}>
                    <Tooltip placement="top" title={t('search')}>
                        <Button type='primary' htmlType={'submit'} className={'search-btn'} ref={btnSearch}
                            style={{ width: 104, height: 39 }}
                            icon={<>
                                <IconlyLight width={22} type={'Search.svg'} />
                            </>}>
                            {t('search')}
                        </Button>
                    </Tooltip>
                    <Tooltip placement="top" title={t('refreshDataTable')}>
                        <Button className={'btn-other'} type='default' style={{ width: 140, height: 39 }}
                            icon={<IconlyLight width={22} type={'Reload.svg'} />}
                            onClick={debounce(resetClick, 250)}>
                            {t('resetSearch')}
                        </Button>
                    </Tooltip>
                </Space>
            </ColSpanResponsive>
            <Form.Item noStyle name='extendResetTick' hidden>
                <Input />
            </Form.Item>
        </>
    )
}
