import {useTranslation} from "react-i18next";
import {useStore} from "@ord-store/index";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import {Rule} from "rc-field-form/lib/interface";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {Form, Input, Row} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";
import React from "react";

export const CountryCreateOrUpdateForm = () => {
    const {t} = useTranslation('country');
    const {t: tCommon} = useTranslation('common');

    const {countryStore: mainStore} = useStore();
    const {mode} = mainStore.createOrUpdateModal;
    const firstFocusRef = useAutoFocus();

    const codeRules = (): Rule[] => {
        const rules: Rule[] = [ValidateUtils.maxLength(50)];
        if (mode === "update") {
            rules.push(ValidateUtils.required);
        }

        return rules;
    };

    return (<>
        <Row gutter={16}>
            <ColSpanResponsive span={24}>
                <FloatLabel required={mode == "update"} label={t('ma')}>
                    <Form.Item name='code' rules={codeRules()}>
                        <OrdInputRegexText regex={RegexUtil.CodeRegex}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('ten')}>
                    <Form.Item name='name' rules={[ValidateUtils.required, ValidateUtils.maxLength(200)]}>
                        <Input allowClear ref={firstFocusRef}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel label={t('phoneCode')}>
                    <Form.Item name='phoneCode' rules={[ValidateUtils.maxLength(50)]}>
                        <Input maxLength={50}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel label={t('currencyCode')}>
                    <Form.Item name='currencyCode' rules={[ValidateUtils.maxLength(20)]}>
                        <Input maxLength={20} type="tel"/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
        </Row>
    </>)
}
