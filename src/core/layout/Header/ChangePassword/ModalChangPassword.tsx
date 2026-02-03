import React, {useEffect, useRef, useState} from "react";
import {Button, Form, Input, Modal, Space} from "antd";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {l} from "@ord-core/language/lang.utils";
import {InformationService} from "@api/InformationService";
import {useTranslation} from "react-i18next";
import uiUtils from "@ord-core/utils/ui.utils";
import FloatLabel from "@ord-components/forms/FloatLabel";
import {PasswordChangeDTO} from "@api/my-shop/index.defs";
import Utils from "@ord-core/utils/utils";
import {CloseOutlined, SaveOutlined} from "@ant-design/icons";
import {t} from "i18next";
import jwtUtils from "@ord-core/utils/jwt.utils";
import {AuthorityApiResourceService} from "@api/my-shop/AuthorityApiResourceService";

const PasswordChangeModal = (props: {
    isVisible: boolean;
    onClose: () => void;
}) => {
    const [form] = Form.useForm();
    const [isLoading, setIsLoading] = useState(false);
    const {t: tCommon} = useTranslation(["common"]);
    const firstFocusRef = useRef<any>(null);

    const handleOk = () => {
        form
            .validateFields()
            .then(async (values: PasswordChangeDTO) => {
                setIsLoading(true);
                try {
                    const result = await AuthorityApiResourceService.changePassword({
                        body: values,
                    });
                    if (result.isSuccessful) {
                        uiUtils.showSuccess(l.transCommon("changePassword.success"));
                        form.resetFields();
                        // @ts-ignore
                        jwtUtils.saveToken(result.data!.accessToken);
                        // @ts-ignore
                        jwtUtils.saveRefreshToken(result.data!.refreshToken);
                        props.onClose();
                    } else {
                        uiUtils.showError(result.errorTranslate);
                    }

                } catch (err) {
                    uiUtils.showError(l.transCommon("changePassword.fail"));
                } finally {
                    setIsLoading(false);
                }
            })
            .catch(() => {
                uiUtils.showCommonValidateForm()
            });
    };

    const handleCancel = () => {
        form.resetFields();
        props.onClose();
    };
    const focus = () => {
        if (firstFocusRef.current) {
            firstFocusRef.current.focus();
        }
    };

    useEffect(() => {
        form.resetFields();
    }, []);

    return (
        <Modal
            title={tCommon("changePassword.change")}
            open={props.isVisible}
            onOk={handleOk}
            confirmLoading={isLoading}
            onClose={handleCancel}
            onCancel={handleCancel}
            footer={<><Button className='me-2' onClick={() => handleCancel()}>
                <Space.Compact><Space><CloseOutlined className="me-1"/></Space>{t('changePassword.cancel')}
                </Space.Compact>
            </Button>
                <Button type="primary" onClick={() => {
                    handleOk()
                }}>
                    <Space.Compact> <Space><SaveOutlined className="me-1"/></Space>{t('saveModal')} </Space.Compact>
                </Button></>}
            afterOpenChange={focus}
        >
            <Form
                form={form}
                layout="vertical"
                name="passwordChangeForm"
            >
                <FloatLabel label={tCommon("changePassword.current")} required>
                    <Form.Item
                        name="currentPassword"
                        rules={[
                            ValidateUtils.requiredWithText(tCommon("changePassword.current")),
                            ValidateUtils.maxLengthWithText(100, tCommon("changePassword.current"))
                        ]}
                    >
                        <Input.Password allowClear ref={firstFocusRef}/>
                    </Form.Item>
                </FloatLabel>

                <FloatLabel label={tCommon("changePassword.new")} required>
                    <Form.Item
                        name="newPassword"
                        rules={[
                            ValidateUtils.requiredWithText(tCommon("changePassword.new")),
                            ValidateUtils.password, ValidateUtils.maxLengthWithText(100, tCommon("changePassword.new"))
                        ]}
                    >
                        <Input.Password allowClear/>
                    </Form.Item>
                </FloatLabel>
                <FloatLabel label={tCommon("changePassword.repeat")} required>
                    <Form.Item
                        name="repeatPassword"
                        rules={[
                            ValidateUtils.requiredWithText(tCommon("changePassword.repeat")),
                            ValidateUtils.maxLengthWithText(100, tCommon("changePassword.repeat")),
                            {
                                validator: (_, value) => {
                                    if (!Utils.isNullOrEmpty(value)) {
                                        const newPass = form.getFieldValue('newPassword').toString();
                                        const repeat = value.toString();
                                        if (newPass != repeat) {
                                            return Promise.reject(
                                                new Error(tCommon("changePassword.repeatInvalid") as any)
                                            );
                                        }
                                    }
                                    return Promise.resolve();
                                },
                            },
                        ]}
                    >
                        <Input.Password allowClear/>
                    </Form.Item>
                </FloatLabel>
            </Form>
        </Modal>
    );
};

export default PasswordChangeModal;
