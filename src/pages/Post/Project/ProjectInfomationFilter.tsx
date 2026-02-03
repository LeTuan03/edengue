import {Button, Form, Input, Row, Space, Tooltip} from "antd";
import {useTranslation} from "react-i18next";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, {useEffect, useRef, useState} from "react";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import {debounce} from "lodash";
import {ISearchProp} from "@ord-components/forms/search/ISearchProp";
import OrdDateRangeInput from "@ord-components/forms/OrdDateRangeInput";

interface SearchEpidemicMonitoringProp extends ISearchProp {
    onReset?: () => void;
}

export const ProjectInfomationFilter: React.FC<SearchEpidemicMonitoringProp> = (props: SearchEpidemicMonitoringProp) => {
    const form = Form.useFormInstance();
    const {t} = useTranslation(["post"]);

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
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('startDate')}>
                    <Form.Item name={'rangeDate'}>
                        <OrdDateRangeInput></OrdDateRangeInput>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('searchText')}>
                    <Form.Item name='filter'>
                        <Input placeholder={t("Tên dự án, đơn vị thực hiện")}
                               allowClear
                               autoFocus/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <Space style={{marginTop: 28}}>
                    <Tooltip placement="top" title={t('search')}>
                        <Button type='primary' htmlType={'submit'} className={'search-btn'} ref={btnSearch}
                                style={{width: 104, height: 39}}
                                icon={<>
                                    <IconlyLight width={22} type={'Search.svg'}/>
                                </>}>
                                {t('search')}
                        </Button>
                    </Tooltip>
                    <Tooltip placement="top" title={t('refreshDataTable')}>
                        <Button className={'btn-other'} type='default' style={{width: 140, height: 39}}
                                icon={<IconlyLight width={22} type={'Reload.svg'}/>}
                                onClick={debounce(resetClick, 250)}>
                            {t('resetSearch')}
                        </Button>
                    </Tooltip>
                </Space>
            </ColSpanResponsive>
            <Form.Item noStyle name='extendResetTick' hidden>
                <Input/>
            </Form.Item>
        </>
    )
}
