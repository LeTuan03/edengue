import './index.scss';
import * as React from 'react';
import {useState} from 'react';
import uiUtils from "@ord-core/utils/ui.utils";
import UiUtils from "@ord-core/utils/ui.utils";
import {observer} from "mobx-react-lite";
import {Button, Flex, Form, Input} from "antd";
import {useNavigate} from 'react-router-dom';
import {useTranslation} from "react-i18next";
import ValidateUtils from "@ord-core/utils/validate.utils";
import FloatLabel from "@ord-components/forms/FloatLabel";
import {AuthorityApiResourceService} from "@api/my-shop/AuthorityApiResourceService";
import { IconlyLight } from '@ord-components/icon/IconlyLight';

const ForgetPassword: React.FC = observer(() => {
    let navigate = useNavigate();
    const [form] = Form.useForm();
    const [isDone, setIsDone] = useState(false);
    const { t } = useTranslation(['login']);
    const onFinish = async (data: any) => {
        try {
            UiUtils.setBusy();
            const ret = await AuthorityApiResourceService.resetPasswordInit({
                body: {
                    email: data.email,
                    userName: data.username
                }
            });
            if (ret.isSuccessful) {
                UiUtils.showSuccess(t('sendEmail'));
                setIsDone(true)
            } else {
                UiUtils.showError(t(ret.errorTranslate))
            }
        } catch (error) {
            uiUtils.showCatchError(error);
        } finally {
            UiUtils.clearBusy();
        }
    };

    return (
        <div className='login-form'>
            {!isDone && <div>
                <h3 className="titleLogin mb-5">{t('forgetPasswordTitle')}</h3>
                <h3 className="textForgetPassword mb-5">{t('registeredEmail')}</h3>
                <Form form={form} layout='vertical' onFinish={onFinish}
                    onFinishFailed={() => uiUtils.showCommonValidateForm()} className="pt-3">
                    <FloatLabel label={t('userName')} required>
                        <Form.Item name='username' rules={[ValidateUtils.requiredNoMess]} >
                            <Input style={{ height: 48 }} maxLength={50} allowClear
                            placeholder={t('UserNamePlacehold')}
                            prefix={
                                <IconlyLight width={24} type={'login-username.svg'}/>
                            }/>
                        </Form.Item>
                    </FloatLabel>
                    <FloatLabel label={t('email')} required>
                        <Form.Item name='email' rules={[ValidateUtils.requiredNoMess, ValidateUtils.email]} >
                            <Input style={{ height: 48 }} maxLength={255} allowClear
                            placeholder={t('EmailPlacehold')}
                            prefix={
                                <IconlyLight width={24} type={'email.svg'}/>
                            }/>
                        </Form.Item>
                    </FloatLabel>

                    <Flex className="gap-5 mt-10">
                        <Button className="login-btn" onClick={() => navigate('/auth/login')}>
                            {t('backToLogin')}
                        </Button>
                        <Button type="primary" className="login-btn" htmlType="submit">
                            {t('accept')}
                        </Button>
                    </Flex>
                </Form>
            </div>
            }
            {isDone && <div>
                <h3 className="titleLogin mb-5">{t('sendEmail')}</h3>
                <h3 className="textForgetPassword mb-5">{t('checkEmail1')} <span className={'font-bold'} >{form.getFieldValue('email')}</span> {t('checkEmail2')}</h3>
                <Flex className="gap-5 mt-10">
                    <Button className="login-btn" onClick={() => navigate('/auth/login')}>
                        {t('backToLogin')}
                    </Button>
                </Flex>
            </div>
            }
        </div>
    )
});
export default ForgetPassword;
