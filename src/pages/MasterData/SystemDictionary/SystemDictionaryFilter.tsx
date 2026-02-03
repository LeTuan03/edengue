import React from "react";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";
import {Col, Form} from "antd";
import {useSelectDictionaryType} from "@ord-components/forms/select/selectDataSource/useSelectDictionaryType";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {SearchIsActived} from "@ord-components/forms/search/SearchIsActived";
import { useTranslation } from "react-i18next";

export const SystemDictionaryFilter = (props: {
    placeHolder?: string;
}) => {
    const {t} = useTranslation('system-dictionary');
    const dictionaryTypeOptions = useSelectDictionaryType();
    return (
        <>
            <Col span={4}>
                <Form.Item name='dictionaryType'>
                    <OrdSelect datasource={dictionaryTypeOptions} allowClear
                               placeholder={t('dictionaryTypePlacehold')}/>
                </Form.Item>
            </Col>
            <SearchIsActived span={4}/>
            <SearchFilterText span={12} placeHolder={props.placeHolder}/>
        </>
    )
}
