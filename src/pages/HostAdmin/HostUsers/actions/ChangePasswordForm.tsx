// src/pages/HostAdmin/HostUsers/actions/ChangePasswordForm.tsx

import React from "react";
import { Form, Input } from "antd";
import FloatLabel from "@ord-components/forms/FloatLabel";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { useTranslation } from "react-i18next";

interface ChangePasswordFormProps {
    form: any;
    name: string;
    userName: string;
}

const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({ form, name, userName }) => {
    const { t } = useTranslation("user-list");

    return (
        <Form form={form} layout="vertical">
            <Form.Item
                label={t('fullName')}
                name="name"
                initialValue={name}
            >
                <Input disabled />
            </Form.Item>
            <Form.Item
                label={t('userName')}
                name="userName"
                initialValue={userName}
            >
                <Input disabled />
            </Form.Item>
            <Form.Item
                label={t('newPassword')}
                name="rawNewPwd"
                initialValue=""
                required={true}
                rules={[ValidateUtils.required, ValidateUtils.password]}
            >
                <Input.Password allowClear autoComplete="off" />
            </Form.Item>
        </Form>
    );
};

export default ChangePasswordForm;
