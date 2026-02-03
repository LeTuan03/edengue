import {useTranslation} from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {Checkbox, Col, Form, Input, Row, Tag} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import React, {useEffect, useState} from "react";
import {useStore} from "@ord-store/index";
import DateUtil from "@ord-core/utils/date.util";
import dayjs from "dayjs";
import {ImageUpload} from "@ord-components/image/imageUpload";
import Utils from "@ord-core/utils/utils";
import {EditorInput} from "@ord-components/forms/EditorInput";
import TextArea from "antd/es/input/TextArea";

export const ProjectCreateOrUpdateForm = () => {
    const {t} = useTranslation('project-infomation');
    const {projectInformationStore: mainStore} = useStore();
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const [mode, setMode] = useState(mainStore.createOrUpdateModal.mode);

    const name = Form.useWatch("name", form);
    const endDate = Form.useWatch("endDate", form);
    const startDate = Form.useWatch("startDate", form);
    const disabledStartDate = (curr: any) => {
        return DateUtil.disableAfterOrSame(curr, endDate) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }

    const disabledEndDate = (curr: any) => {
        return DateUtil.disableBeforeOrSame(curr, startDate) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }

    const disableDate = (current: any) => {
        return DateUtil.disableBefore(current, dayjs(new Date())) || DateUtil.disableBefore(current, dayjs(new Date(1900, 0, 1)));
    }

    useEffect(() => {
        if (mode === 'addNew') {
            form.setFieldsValue({
                "slug": Utils.generateSlug(name),
            })
        }
    }, [name]);

    return (<div>
        <Row gutter={16}>
            <Col flex="360px" className='flex-shrink-0'>
                <Form.Item name='imageUrl'>
                    <ImageUpload/>
                </Form.Item>
            </Col>
            <Col flex="1">
                <Row gutter={16}>
                    <ColSpanResponsive span={24}>
                        <FloatLabel required label={t('name')}>
                            <Form.Item name={'name'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                <Input allowClear ref={firstFocusRef}/>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('organization')} required>
                            <Form.Item name={'organization'}
                                       rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                <Input allowClear/>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('startDate')} required>
                            <Form.Item name={'startDate'} rules={[ValidateUtils.required]}>
                                <OrdDateInput disabledDate={(current) => disabledStartDate(current)}></OrdDateInput>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('endDate')} required>
                            <Form.Item name={'endDate'} rules={[ValidateUtils.required]}>
                                <OrdDateInput disabledDate={(current) => disabledEndDate(current)}></OrdDateInput>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('slug')} required>
                            <Form.Item name={'slug'}
                                       rules={[ValidateUtils.required, ValidateUtils.maxLength(100), ValidateUtils.slug]}>
                                <Input allowClear/>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('publishedDateTime')} required>
                            <Form.Item name={'publishedDateTime'} rules={[ValidateUtils.required]}>
                                <OrdDateInput disabledDate={(current) => disableDate(current)}></OrdDateInput>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('description')}>
                            <Form.Item name={'description'} rules={[ValidateUtils.maxLength(512)]}>
                                <TextArea></TextArea>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel>
                            <Form.Item name={'published'} valuePropName="checked" initialValue={false}>
                                <Checkbox>{t('published')}</Checkbox>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel>
                            <Form.Item name={'isMain'} valuePropName="checked" initialValue={false}>
                                <Checkbox>{t('isMain')}</Checkbox>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                </Row>
            </Col>
            <Col span={24}>
                <FloatLabel label={t('content')} required>
                    <Form.Item
                        name="content"
                        rules={[ValidateUtils.required]}
                    >
                        <EditorInput/>
                    </Form.Item>
                </FloatLabel>
            </Col>
        </Row>
    </div>)
}
