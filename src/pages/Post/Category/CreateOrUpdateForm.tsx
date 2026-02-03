import {useTranslation} from "react-i18next";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {Form, Input, Row} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import {useEffect, useState} from "react";
import {useStore} from "@ord-store/index";
import Utils from "@ord-core/utils/utils";

export const PostCategoryCreateOrUpdateForm = () => {
    const {t} = useTranslation('post-category');
    const {postCategoryStore: mainStore} = useStore();
    const form = Form.useFormInstance();
    const [mode, setMode] = useState(mainStore.createOrUpdateModal.mode);
    const name = Form.useWatch("name", form);

    useEffect(() => {
        if (mode === 'addNew') {
            form.setFieldsValue({
                "slug": Utils.generateSlug(name),
            })
        }
    }, [name]);

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel label={t('categoryName')} required>
                    <Form.Item name={'name'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear autoFocus/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel label={t('categorySlug')} required={true}>
                    <Form.Item name={'slug'}
                               rules={[ValidateUtils.required, ValidateUtils.maxLength(100), ValidateUtils.slug]}>
                        <Input allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('description')}>
                    <Form.Item name={'description'} rules={[ValidateUtils.maxLength(1024)]}>
                        <Input.TextArea allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
        </Row>
    </div>)
}
