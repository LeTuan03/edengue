import { Button, Col, Form, Input, Modal, Row, Space } from "antd";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import { CommentApiResourceService } from "@api/my-shop/CommentApiResourceService";
import UiUtils from "@ord-core/utils/ui.utils";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { Bold, ClassicEditor, Essentials, Italic, Paragraph } from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';
import './ModalComment.css';
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";
import { CloseOutlined, NotificationOutlined } from "@ant-design/icons";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, { useEffect, useRef, useState } from "react";

const ModalComment = (props: {
    isVisible?: boolean;
    onClose: () => void;
}) => {
    const [form] = Form.useForm();
    const { sessionStore } = useStore();
    const { t } = useTranslation('comment');
    const [editorContent, setEditorContent] = useState('');
    useEffect(() => {
        const fetchData = async () => {
            const contentFromAPI = "<p>Đây là nội dung từ API</p>"; // Dữ liệu từ API
            setEditorContent(contentFromAPI);
            // form.setFieldsValue({ content: contentFromAPI });
            // setEditorContent(form.getFieldValue('content'));
        };

        fetchData();
    }, [form]);
    const handleOk = () => {
        form
            .validateFields()
            .then(async (values: any) => {
                UiUtils.setBusy();
                try {
                    const result = await CommentApiResourceService.sendComment({
                        body: values,
                    });
                    if (result.isSuccessful) {
                        UiUtils.showSuccess(t('success'))
                        form.resetFields();
                        props.onClose();
                    } else {
                        UiUtils.showError(result.errorTranslate)
                    }

                } catch (err) {
                    UiUtils.showError(t('fail'))
                } finally {
                    setTimeout(() => {
                        UiUtils.clearBusy();
                    }, 500);
                }
            })
            .catch(() => {
                UiUtils.showCommonValidateForm()
            });
    };
    const handleCKEditorChange = (event: any, editor: any) => {
        const data = editor.getData();
        setEditorContent(data);
        form.setFieldsValue({ content: data }); // Cập nhật giá trị của "content" trong form
    };

    const handleCancel = () => {
        form.resetFields();
        props.onClose();
    };
    const disableSpaceInputCode = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === " " || e.code === "Space") {
            e.preventDefault();
        }
    };
    const Footer = (
        <>
            <Button className='me-2' onClick={() => handleCancel()}>
                <Space.Compact><Space><CloseOutlined className="me-1" /></Space>{t('cancelModal')}
                </Space.Compact>
            </Button>
            <Button type="primary" onClick={() => { handleOk() }}>
                <Space.Compact> <Space><NotificationOutlined
                    className="me-1" /></Space>{t('buttonSend')}</Space.Compact>
            </Button>
        </>
    );
    const firstFocusRef = useRef<any>(null);
    const afterOpenChange = (value: boolean) => {
        if (!value) {
            return
        }
        if (form) {
            form.setFieldsValue({
                ...sessionStore.appSession.user
            });
        }
        if (firstFocusRef.current) {
            firstFocusRef.current.focus();
        }
    };
    return (
        <Modal
            title={t("title")}
            width={900}
            open={props.isVisible}
            onOk={handleOk}
            onClose={handleCancel}
            onCancel={handleCancel}
            footer={Footer}
            afterOpenChange={afterOpenChange}
            destroyOnClose
        >
            <Form
                form={form}
                layout="vertical"
                name="passwordChangeForm"
            >
                <Row gutter={[16, 16]} className={'mt-3'} style={{ alignItems: 'stretch' }}>

                    <Col lg={12} md={12} sm={24}>
                        <FloatLabel label={t('email')} required>
                            <Form.Item
                                name="email"
                                rules={[
                                    ValidateUtils.requiredWithText(t('email')),
                                    ValidateUtils.email,
                                    ValidateUtils.maxLengthWithText(255, t('email'))
                                ]}
                            >
                                <Input ref={firstFocusRef} allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                    <Col lg={8} md={12} sm={24}>
                        <FloatLabel label={t('phone')} required>
                            <Form.Item
                                name="phoneNumber"
                                rules={[
                                    ValidateUtils.requiredWithText(t('phone')),
                                    ValidateUtils.phoneNumberVietNam,
                                ]}
                            >
                                <OrdInputRegexText regex={RegexUtil.NumberOnly} onKeyDown={disableSpaceInputCode}
                                    maxLength={20}
                                    allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                    <Col lg={24} md={24} sm={24}>
                        <FloatLabel label={t('content')} required>
                            <Form.Item style={{ height: 350 }}
                                name="content"
                                rules={[
                                    ValidateUtils.requiredWithText(t('content')),
                                ]}
                            >
                                <div>
                                    <CKEditor
                                        editor={ClassicEditor}
                                        config={{
                                            toolbar: ['undo', 'redo', '|', 'bold', 'italic'],
                                            initialData: '',
                                        }}
                                        data={editorContent} // Set giá trị từ state
                                        onChange={handleCKEditorChange} // Lắng nghe sự kiện thay đổi
                                    />
                                </div>
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                </Row>
            </Form>

        </Modal>
    );
};

export default ModalComment;
