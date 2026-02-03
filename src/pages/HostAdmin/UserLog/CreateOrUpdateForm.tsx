import {useTranslation} from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {Form, Input, Row} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import OrdDateInput from "@ord-components/forms/OrdDateInput";

export const LogCreateOrUpdateForm = () => {
    const {t} = useTranslation('userLog');
    const form = Form.useFormInstance();

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('userName')}>
                    <Form.Item name={ 'userName'}>
                        <OrdSelect datasource={useSelectProvince('')}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('action')}>
                    <Form.Item name={ 'endpoint'}>
                        <OrdSelect datasource={useSelectProvince('')}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('method')}>
                    <Form.Item name={ 'method'}>
                        <Input/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('ipAddress')}>
                    <Form.Item name={ 'ipAddress'}>
                        <Input/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('userAgent')}>
                    <Form.Item name={ 'userAgent'}>
                        <Input/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('timestamp')}>
                    <Form.Item name={ 'timestamp'}>
                        <OrdDateInput format={"DD/MM/YYYY HH:ss"}></OrdDateInput>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <Form.Item name={ 'UserId'} hidden>
                <Input/>
            </Form.Item>
        </Row>
    </div>)
}
