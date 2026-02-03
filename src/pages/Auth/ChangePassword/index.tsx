import './index.scss';
import * as React from 'react';
import { useState } from 'react';
import UiUtils from "@ord-core/utils/ui.utils";
import { observer } from "mobx-react-lite";
import { Button, Flex, Form, Input } from "antd";
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { KeyOutlined } from "@ant-design/icons";
import FloatLabel from "@ord-components/forms/FloatLabel";
import { LoginIcon } from "@ord-components/icon/LoginIcon";
import { AuthorityApiResourceService } from "@api/my-shop/AuthorityApiResourceService";

const ForgetPassword: React.FC = observer(() => {
    const [form] = Form.useForm();
    const { t } = useTranslation(['forgetPassword']);
    const { key } = useParams();
    const [status, setStatus] = useState("checking");
    const onFinish = async (data: any) => {
        try {
            UiUtils.setBusy();
            const ret = await AuthorityApiResourceService.resetPasswordFinish({
                body: {
                    key: key,
                    newPassword: data.password,
                }
            });
            if (ret.isSuccessful) {
                UiUtils.showSuccess(t('success'));
                setStatus("done");
            } else {
                UiUtils.showError(ret.errorTranslate)
            }
        } catch (error) {
            UiUtils.showCatchError(error);
        } finally {
            UiUtils.clearBusy();
        }
    };
    React.useEffect(() => {
        try {
            UiUtils.setBusy();
            AuthorityApiResourceService.resetPasswordCheck({
                body: {
                    key: key,
                }
            }).then(async (d) => {
                if (d.isSuccessful) {
                    setStatus("checked");
                } else {
                    setStatus("notFound");
                }
            });
        } catch (error) {
            UiUtils.showCatchError(error);
        } finally {
            UiUtils.clearBusy();
        }
    },[key])
    return (
        <div>
            {status == "checked" && <div>
                <h3 className="titleLogin mb-5">{t('changePassword')}</h3>
                <Form form={form} layout='vertical' onFinish={onFinish}
                    onFinishFailed={() => UiUtils.showCommonValidateForm()} className="pt-3">
                    <FloatLabel required label={t('newPassword')}>
                        <Form.Item name='password'
                            rules={[ValidateUtils.requiredNoMess]}>
                            <Input.Password style={{ height: 44 }} maxLength={100} />
                        </Form.Item>
                    </FloatLabel>
                    <Flex className="gap-3 mt-3 flex-col">
                        <Button type="primary" className="login-btn" htmlType="submit">
                            <KeyOutlined />
                            {t('accept')}
                        </Button>
                    </Flex>
                </Form>
            </div>
            }
            {status == "done" && <div>
                <h3 className="titleLogin mb-5">{t('success')}</h3>
                <BackButton></BackButton>
            </div>
            }
            {status == "notFound" && <div>
                <h3 className="titleLogin mb-5">{t('notFoundTitle')}</h3>
                <h3 className="textForgetPassword mb-5">{t('notFound')} </h3>
                <BackButton></BackButton>
            </div>
            }
        </div>
    )
});

export default ForgetPassword;

const BackButton = (()=>{
    let navigate = useNavigate();
    const { t } = useTranslation(['forgetPassword']);
    return (
        <Flex className="gap-3 mt-3 flex-col">
                <Button className="login-btn" onClick={() => navigate('/auth/login')}>
                    <LoginIcon />
                    {t('backToLogin')}
                </Button>
                </Flex>
    )
})
