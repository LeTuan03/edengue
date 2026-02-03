import React, { useEffect, useState } from "react";
import { Button, Col, Form, Input, Modal, Row } from "antd";
import { useTranslation } from "react-i18next";
import uiUtils from "@ord-core/utils/ui.utils";
import { TenantDto, UpdateUserInfoDto } from "@api/my-shop/index.defs";
import FloatLabel from "@ord-components/forms/FloatLabel";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { RegisterApiResourceService } from "@api/my-shop/RegisterApiResourceService";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";

const RegisterModal = (props: {
    isVisible?: boolean;
    onClose: () => void;
}) => {
    const { t } = useTranslation("register");
    const {t: tCommon} = useTranslation('common');
    const [form] = Form.useForm();
    const [isLoading, setIsLoading] = useState(false);
    const disableSpaceInputCode = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === " " || e.code === "Space") {
            e.preventDefault();
        }
    };
    const handleOk = () => {
        form
            .validateFields()
            .then(async (values: TenantDto) => {
                setIsLoading(true);
                try {
                    const result = await RegisterApiResourceService.register({
                        body: values,
                    });
                    if (result.isSuccessful) {
                        uiUtils.showSuccess(t("success"));
                        props.onClose();
                    } else {
                        uiUtils.showError(result.errorTranslate);
                    }

                } catch (err) {
                    uiUtils.showError(t("fail"));
                } finally {
                    setIsLoading(false);
                }
            })
            .catch(() => {
                uiUtils.showCommonValidateForm();
            });

    };

    const handleCancel = () => {
        props.onClose();
    };
    const Footer = (
        <>
            <Button onClick={() => handleCancel()}>{t("cancel")}</Button>
            <Button onClick={() => handleOk()} type="primary" >
                {t("ok")}
            </Button>
        </>
    );
    return (

        <Modal title={t('title')}
              width={'800px'}
            confirmLoading={isLoading}
            footer={Footer}
            open={props.isVisible}
            onOk={handleOk}
            onCancel={handleCancel}>
            <Form
                form={form}
                layout="vertical"
                name="registerModal"
            >
                <Row gutter={16}>
                    <Col span={24}>
                        <FloatLabel required label={t('name')}>
                            <Form.Item name='name' rules={[ValidateUtils.required,ValidateUtils.maxLength(100)]}>
                                <Input maxLength={100} />
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                    <Col span={12}>
                        <FloatLabel label={t('PhoneNumber')} required>
                            <Form.Item name='phoneNumber' rules={[ValidateUtils.required,ValidateUtils.phoneNumberVietNam]}>
                                <OrdInputRegexText regex={RegexUtil.NumberOnly} onKeyDown={disableSpaceInputCode} maxLength={20}/>
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                    <Col span={12}>
                        <FloatLabel label={t('Email')} required>
                            <Form.Item name='email' rules={[ValidateUtils.required,ValidateUtils.email]}>
                                <Input maxLength={50} />
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                    <Col span={24}>
                        <FloatLabel label={tCommon('Address')}>
                            <Form.Item name='address' rules={[ValidateUtils.maxLength(200)]}>
                                <Input maxLength={200} />
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                    <Col span={24}>
                        <FloatLabel label={t('ownerName')} required>
                            <Form.Item name='ownerName' rules={[ValidateUtils.required,ValidateUtils.maxLength(100)]}>
                                <Input maxLength={100} />
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                    <Col span={12}>
                        <FloatLabel label={t('ownerPhone')}>
                            <Form.Item name='ownerPhone'
                                rules={[ValidateUtils.phoneNumberVietNam]}>
                                <Input maxLength={20} />
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                    <Col span={12}>
                        <FloatLabel label={t('ownerIdentityNumber')}>
                            <Form.Item name='ownerIdentityNumber' rules={[ValidateUtils.cccd]}>
                                <Input maxLength={20} />
                            </Form.Item>
                        </FloatLabel>
                    </Col>
                </Row>
            </Form>
        </Modal>

    )
}
export default RegisterModal;
