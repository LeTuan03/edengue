import { useStore } from "@ord-store/index";
import { useTranslation } from "react-i18next";
import UiUtils from "@ord-core/utils/ui.utils";
import Utils from "@ord-core/utils/utils";
import { Form, Input } from "antd";
import { UndoOutlined } from "@ant-design/icons";
import React from "react";
import { l } from "@ord-core/language/lang.utils";
import { UserNS } from "@pages/HostAdmin/HostUsers/user.util";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { ActionLazy } from "@ord-components/table/cells/ActionLazy";
import FloatLabel from "@ord-components/forms/FloatLabel";
import jwtUtils from "@ord-core/utils/jwt.utils";
import { HostUserApiResourceService } from "@api/my-shop/HostUserApiResourceService";

const ChangePasswordForm = () => {
    const { userListStore } = useStore();
    
    const { t } = useTranslation(userListStore.getNamespaceLocale());
    return (<>
        <FloatLabel label={l.trans(UserNS + '.Name')} >
            <Form.Item name='name'>
                <Input disabled />
            </Form.Item>
        </FloatLabel>
        <FloatLabel label={l.trans('common.UserName')} >
            <Form.Item name='userName'>
                <Input disabled />
            </Form.Item>
        </FloatLabel>
        <FloatLabel required label={l.trans('common.NewPassword')}>
            <Form.Item name='newPassword'
                rules={[ValidateUtils.required, ValidateUtils.password]}>
                <Input.Password autoComplete='off' maxLength={100} allowClear />
            </Form.Item>
        </FloatLabel>
    </>);
}

class ChangePwdAction extends ActionLazy {
    icon(): React.ReactNode {
        return <UndoOutlined />;
    }

    onClick(record: any): void {
        const user = record;
        this.props.entityModalStore.openModalForm({
            modal: {
                title: l.trans(UserNS + '.ChangePasswordModalTitle'),
                width: 600
            },
            entity: {
                id: user.id,
                name: user.name,
                userName: user.userName
            },
            formContent: (form) => (<ChangePasswordForm />),
            onSave: async (saveData) => {
                const result = await HostUserApiResourceService.changePasswordByAdmin({
                    body: {
                        id: user.id,
                        rawNewPwd: saveData.newPassword
                    }
                });
                const isSuccessful = result.isSuccessful || false;
                if (isSuccessful) {
                    UiUtils.showSuccess(l.transCommon("changePassword.success"));
                    if (!Utils.isEmptyOrWhiteSpace(result.data?.accessToken)) {
                        // @ts-ignore
                        jwtUtils.saveToken(result.data!.accessToken);
                        // @ts-ignore
                        jwtUtils.saveRefreshToken(result.data!.refreshToken);
                    }
                    this.props.entityModalStore.closeModal(user.id);
                } else {
                    UiUtils.showError(result.errorTranslate)
                }
                return isSuccessful;
            }
        },user.id);
    }
}

export default ChangePwdAction;
