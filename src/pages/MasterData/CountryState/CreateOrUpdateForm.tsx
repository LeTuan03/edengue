import {useTranslation} from "react-i18next";
import {useStore} from "@ord-store/index";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {Form, Input, Row} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";

export const CountryStateCreateOrUpdateForm = () => {
    const {t} = useTranslation('country-state');
    const {t: tCommon} = useTranslation('common');

    const {countryStateStore: mainStore} = useStore();
    const firstFocusRef = useAutoFocus();
    
    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('stateCode')}>
                    <Form.Item name={['province_unique_code', 'code']} rules={[ValidateUtils.required,ValidateUtils.maxLength(50)]}>
                        <OrdInputRegexText regex={RegexUtil.NumberOnly} allowClear firstFocusRef={firstFocusRef}></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('stateCodeName')}>
                    <Form.Item name={['province_unique_code', 'codeName']} rules={[ValidateUtils.required,ValidateUtils.maxLength(255)]}>
                        <OrdInputRegexText regex={RegexUtil.CodeNameRegex} allowClear autoFocus></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('stateName')}>
                    <Form.Item name={['province_unique_code', 'name']} rules={[ValidateUtils.required,ValidateUtils.maxLength(255)]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('stateFullName')}>
                    <Form.Item name={['province_unique_code', 'fullName']} rules={[ValidateUtils.required,ValidateUtils.maxLength(255)]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
        </Row>
    </div>)
}
