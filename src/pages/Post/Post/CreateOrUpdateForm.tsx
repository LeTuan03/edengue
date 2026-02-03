import { useTranslation } from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Button, Checkbox, Col, Form, Input, Row, Tag } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import { useSelectPostCategory } from "@ord-components/forms/select/selectDataSource/useSelectPostCategory";
import React, { useEffect, useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { useWatch } from "antd/es/form/Form";
import { EditorInput } from "@ord-components/forms/EditorInput";
import { useStore } from "@ord-store/index";
import DateUtil from "@ord-core/utils/date.util";
import dayjs from "dayjs";
import { ImageUpload } from "@ord-components/image/imageUpload";
import Utils from "@ord-core/utils/utils";
import TextArea from "antd/es/input/TextArea";
interface Props {
    mode: 'addNew' | 'update' | 'approve' | 'viewDetail';
}


export const PostCreateOrUpdateForm: React.FC<Props> = ({ mode }) => {
    const { t } = useTranslation('post');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const [tags, setTags] = useState([]);
    const formTag = useWatch('tags', form)
    const title = Form.useWatch("title", form);

    useEffect(() => {
        const initialTags = form.getFieldValue("tags") || [];
        setTags(initialTags);
    }, [formTag]);

    useEffect(() => {
        if (mode === 'addNew') {
            form.setFieldsValue({
                "slug": Utils.generateSlug(title),
            })
        }
    }, [title]);

    const [isDisabled, setIsDisabled] = useState(true);
    useEffect(() => {
        if (mode === 'update' || mode === 'addNew') {

            setIsDisabled(false);
        } else {
            setIsDisabled(true);
        }
    }, [mode, form]);

    const [inputValue, setInputValue] = useState<string>("");
    const onChange = (newTags: any) => {
        setTags(newTags);
        form.setFieldsValue({ tags: newTags }); // Cập nhật Form
    };

    const addTag = () => {
        // @ts-ignore
        if (inputValue.trim() !== "" && !tags.includes(inputValue?.trim())) {
            const newTags = [...tags, inputValue.trim()];
            onChange(newTags);
            setInputValue("");
        }
    };

    const removeTag = (tagToRemove: string) => {
        const newTags = tags.filter(tag => tag !== tagToRemove);
        onChange(newTags);
    };

    const disableDate = (current: any) => {
        return DateUtil.disableBefore(current, dayjs(new Date())) || DateUtil.disableBefore(current, dayjs(new Date(1900, 0, 1)));
    }

    return (<div>
        <Row gutter={16}>
            <Col flex="360px" className='flex-shrink-0'>
                <Form.Item name='imageUrl'>
                    <ImageUpload disabled={isDisabled} />
                </Form.Item>
            </Col>

            <Col flex="1">
                <Row gutter={16}>
                    <ColSpanResponsive span={24}>
                        <FloatLabel required label={t('postTitle')}>
                            <Form.Item name={'title'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                <Input allowClear ref={firstFocusRef} disabled={isDisabled} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('slug')} required>
                            <Form.Item name={'slug'} rules={[ValidateUtils.required, ValidateUtils.maxLength(100), ValidateUtils.slug]}>
                                <Input allowClear disabled={isDisabled} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('category')}>
                            <Form.Item name={'category'}>
                                <OrdSelect mode={"multiple"} datasource={useSelectPostCategory()} allowClear
                                    maxTagCount={3} maxTagTextLength={15} disabled={isDisabled}
                                ></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {/* <ColSpanResponsive span={24}>
                        <FloatLabel label={t('tags')}>
                            <Form.Item name="tags">
                                <Input
                                    maxLength={255}
                                    allowClear
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onPressEnter={addTag}
                                    placeholder="Nhập tag..."
                                    disabled={isDisabled}
                                    suffix={
                                        <Button
                                            style={{ height: '25px', width: '25px', backgroundColor: '#007cba' }}
                                            icon={<PlusOutlined style={{ color: 'white' }} />} onClick={addTag}
                                            disabled={!inputValue.trim()}>
                                        </Button>
                                    }
                                />
                                <div style={{ marginTop: "10px" }}>
                                    {tags && tags.map((tag, index) => (
                                        <Tag key={index} closable onClose={() => removeTag(tag)}>
                                            {tag}  disabled={isDisabled}
                                        </Tag>
                                    ))}
                                </div>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive> */}
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('description')}>
                            <Form.Item name={'description'} rules={[ValidateUtils.maxLength(512)]}>
                                <TextArea disabled={isDisabled} ></TextArea>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('publishedDateTime')} required>
                            <Form.Item name={'publishedDateTime'} rules={[ValidateUtils.required]}>
                                <OrdDateInput disabledDate={(current) => disableDate(current)} disabled={isDisabled}></OrdDateInput>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('published')}>
                            <Form.Item name={'published'} valuePropName="checked" initialValue={false}>
                                <Checkbox disabled={isDisabled} ></Checkbox>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                </Row>
            </Col>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('content')} required>
                    <Form.Item
                        name="content"
                        rules={[ValidateUtils.required]}


                    >
                        <EditorInput disabled={isDisabled} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
        </Row>
    </div>)
}
