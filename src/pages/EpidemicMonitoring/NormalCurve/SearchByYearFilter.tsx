
import React from "react";
import { Form } from "antd";
import { UseSelectYear } from "@ord-components/forms/select/selectDataSource/useSelectYear";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import { SearchFilterAndIsActived } from "@ord-components/forms/search/SearchFilterAndIsActived";
import { useTranslation } from "react-i18next";

export const NormalCurveFilter: React.FC = () => {
    const yearSelects = UseSelectYear();
     const {t} = useTranslation('normal-curve');
    return (
        <>
            <ColSpanResponsive span={4}>
                <Form.Item name='year'>
                    <OrdSelect datasource={yearSelects} allowClear placeholder={t('select-year')} />
                </Form.Item>
            </ColSpanResponsive>
            <SearchFilterAndIsActived placeHolder={t('curve-name')} />
        </>
    );
};
