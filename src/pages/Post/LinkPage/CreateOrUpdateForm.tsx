import { useTranslation } from "react-i18next";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Checkbox, Col, Form, Input, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React from "react";
import { useStore } from "@ord-store/index";
import { ImageUpload } from "@ord-components/image/imageUpload";

export const LinPageCreateOrUpdateForm = () => {
    const { linkPageStore: mainStore } = useStore();
    const { t } = useTranslation(mainStore.getNamespaceLocale());

    return (<div>
        <Row gutter={16}>
            <Col flex="200px" className='flex-shrink-0'>
                <Form.Item name='imageUrl'>
                    <ImageUpload />
                </Form.Item>
            </Col>
            <Col flex="1">
                <Row gutter={16}>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('name')} required>
                            <Form.Item name={'title'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                <Input allowClear autoFocus />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('slug')} required={true}>
                            <Form.Item name={'url'}
                                rules={[ValidateUtils.required, ValidateUtils.maxLength(100), ValidateUtils.url]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('note')}>
                            <Form.Item name={'note'} rules={[ValidateUtils.maxLength(512)]}>
                                <Input.TextArea allowClear rows={4} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                            <Form.Item name={'published'} valuePropName="checked" initialValue={false}>
                                <Checkbox>{t('published')}</Checkbox>
                            </Form.Item>
                    </ColSpanResponsive>
                </Row>
            </Col>
        </Row>
    </div>)
}
