import { Checkbox, Col, Form, FormInstance, Input, Row, Tabs, TabsProps } from "antd";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import ListPermissionInput from "@ord-components/forms/ListPermissionInput";
import FloatLabel from "@ord-components/forms/FloatLabel";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import RegexUtil from "@ord-core/utils/regex.util";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";

const HostRoleCreateOrUpdateForm = (props: {
    form: FormInstance
}) => {
    const { hostRoleStore: mainStore } = useStore();
    const { t } = useTranslation(mainStore.getNamespaceLocale());
    const { t: tCommon } = useTranslation('common');
    const { mode } = mainStore.createOrUpdateModal;
    const firstFocusRef = useAutoFocus();

    const items: TabsProps['items'] = [{
        key: '1',
        label: t('tabInfor'),
        children: (<Row gutter={18}>
            {/* <ColSpanResponsive span={12}>
                <FloatLabel label={t('code')}>
                    <Form.Item
                        name='code' rules={codeRules()}>
                        <OrdInputRegexText  regex={RegexUtil.CodeRegex} disabled={mode !== 'addNew'} allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive> */}
            <ColSpanResponsive span={12}>
                <FloatLabel label={t('code')} required>
                    <Form.Item
                        name='code' rules={[ValidateUtils.maxLength(50), ValidateUtils.required]}>
                        <OrdInputRegexText regex={RegexUtil.CodeRegex} allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={12}>
                <FloatLabel label={t('name')} required>
                    <Form.Item name='name' rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input ref={firstFocusRef} allowClear />
                    </Form.Item>
                </FloatLabel>

            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('description')}>
                    <Form.Item name='description' rules={[ValidateUtils.maxLength(255)]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>

            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <Form.Item noStyle name='isActive' valuePropName="checked" initialValue={true}>
                    <Checkbox className="mt-7">{tCommon('dang_hoat_dong')}</Checkbox>
                </Form.Item>
            </ColSpanResponsive>

        </Row>)
    }, {
        key: '2',
        label: t('tabPermissions'),
        children: (
            <FloatLabel label={t('tabPermissions')}>
                <Form.Item name='listPermission' rules={[ValidateUtils.required]}>
                    <ListPermissionInput disabled={mode === 'viewDetail'} />
                </Form.Item>
            </FloatLabel>
        ),
        forceRender: true
    }];
    return (<>
        <Tabs items={items} />
    </>)
}
export default HostRoleCreateOrUpdateForm;
