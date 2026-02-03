import {useTranslation} from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {Form, Input, InputNumber, Row} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useSelectDictionaryType} from "@ord-components/forms/select/selectDataSource/useSelectDictionaryType";
import Checkbox from "antd/lib/checkbox";

export const SystemDictionaryCreateOrUpdateForm = () => {
    const {t} = useTranslation('system-dictionary');
    const {t: tCommon} = useTranslation(['common']);
    const firstFocusRef = useAutoFocus();

    const dictionaryTypeOptions = useSelectDictionaryType();
    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('dictionaryType')}>
                    <Form.Item name={'dictionaryType'} rules={[ValidateUtils.required]}>
                        <OrdSelect datasource={dictionaryTypeOptions}></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('code')}>
                    <Form.Item name={'code'} rules={[ValidateUtils.required, ValidateUtils.maxLength(30)]}>
                        <Input allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('name')}>
                    <Form.Item name={'name'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('nameEn')}>
                    <Form.Item name={'nameEn'} rules={[ValidateUtils.maxLength(255)]}>
                        <Input allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel label={t('orderNumber')}>
                    <Form.Item name={'orderNumber'}>
                        <InputNumber max={999999} min={0} style={{width: '100%'}}></InputNumber>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <Form.Item noStyle name='isActive' initialValue={true} valuePropName="checked">
                    <Checkbox className="mt-7">{tCommon('dang_hoat_dong')}</Checkbox>
                </Form.Item>
            </ColSpanResponsive>
        </Row>
    </div>)
}
