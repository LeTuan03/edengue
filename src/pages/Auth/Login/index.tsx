import './index.scss';
import * as React from 'react';
import uiUtils from "@ord-core/utils/ui.utils";
import jwtUtils from "@ord-core/utils/jwt.utils";
import { observer } from "mobx-react-lite";
import appInformationApiService from "@ord-core/service-proxies/session/appInformationApiService";
import { useStore } from "@ord-store/index";
import paths from "@ord-core/config/paths";
import { Button, Checkbox, Flex, Form, Input } from "antd";
import { useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import ValidateUtils from "@ord-core/utils/validate.utils";
import Utils from "@ord-core/utils/utils";
import { AuthorityApiResourceService } from "@api/my-shop/AuthorityApiResourceService";
import { useEffect, useState } from 'react';
import CaptchaLoginService, { FAILED_COUNT } from "@pages/Auth/Login/captchaLogin.service";
import { useLiveQuery } from "dexie-react-hooks";
import settingDb from "@ord-core/db/setting.db";
import { CaptchaLogin } from "@pages/Auth/Login/captchaLogin";
import FloatLabel from '@ord-components/forms/FloatLabel';
import { IconlyLight } from '@ord-components/icon/IconlyLight';

const Login: React.FC = observer(() => {
    const { sessionStore } = useStore();
    let navigate = useNavigate();
    const [form] = Form.useForm();
    const { t } = useTranslation(['login']);
    const [mustCaptcha, setMustCaptcha] = useState(false);
    const failedCount = useLiveQuery(() => {
        return settingDb.getSetting(FAILED_COUNT);
    });
    const onFinish = async (data: any) => {
        try {
            uiUtils.setBusy();
            data.username = data.username.toString().trim();
            const ret = await AuthorityApiResourceService.login({
                body: {
                    username: data.username,
                    password: data.password,
                    rememberMe: data.rememberMe ?? false,
                    // captchaId: data.captchaId,
                    // captchaCode: data.captchaCode,
                }
            });
            if (ret.isSuccessful && !!ret.data && !!ret.data.accessToken) {
                await CaptchaLoginService.clear();
                jwtUtils.saveToken(ret.data!.accessToken || '');
                jwtUtils.saveRefreshToken(ret.data!.refreshToken || '');
                const boostrapDto = await appInformationApiService.getBoostrap();
                sessionStore.setSession(boostrapDto);
                window.location.href = paths.root;
            } else {
                await CaptchaLoginService.incrementFailed();
                form.setFieldValue('reloadCaptchaTick', Number(new Date()));
                let mes = Utils.isNullOrEmpty(ret.errorTranslate) ? ret.errorMessage : ret.errorTranslate;
                uiUtils.showError(mes);
            }
        } catch (error) {
            uiUtils.showCatchError(error);
        } finally {
            uiUtils.clearBusy();
        }
    };
    const disableSubmit_w = Form.useWatch('disableSubmit', form);
    useEffect(() => {
        setMustCaptcha(CaptchaLoginService.isMustCaptcha(failedCount));
    }, [failedCount]);
    return (
        <div className='login-form-container'>
            <h2 className="login-title">ĐĂNG NHẬP</h2>
            <Form form={form} layout='vertical' onFinish={onFinish}
                autoComplete={'on'}
                className="modern-form"
                onFinishFailed={() => uiUtils.showCommonValidateForm()}>

                <Form.Item
                    name='username'
                    label="Tên đăng nhập"
                    rules={[ValidateUtils.requiredNoMess]}
                >
                    <Input
                        prefix={<IconlyLight width={20} type={'login-username.svg'} />}
                        placeholder="Nhập tên đăng nhập"
                        autoComplete={'username'}
                        maxLength={100}
                    />
                </Form.Item>

                <Form.Item
                    name='password'
                    label="Mật khẩu"
                    rules={[ValidateUtils.requiredNoMess]}
                >
                    <Input.Password
                        prefix={<IconlyLight width={20} type={'login-password.svg'} />}
                        placeholder="Nhập mật khẩu"
                        autoComplete={'password'}
                        maxLength={100}
                        iconRender={(visible) => (visible ?
                            <img src="/images/icon/Light/login-password-eye-close.svg" alt="hide" style={{ width: '20px' }} /> :
                            <img src="/images/icon/Light/login-password-eye.svg" alt="show" style={{ width: '20px' }} />
                        )}
                    />
                </Form.Item>

                <div className="form-actions">
                    <Form.Item name="rememberMe" valuePropName="checked" initialValue={false} noStyle>
                        <Checkbox className="glass-checkbox">Ghi nhớ tài khoản</Checkbox>
                    </Form.Item>
                    <a className="forget-link">
                        {/* onClick={() => navigate('/auth/forget-password')} */}
                        Quên mật khẩu?
                    </a>
                </div>

                <Form.Item className="submit-item">
                    <Button type="primary" className="login-btn-v2" htmlType="submit" disabled={disableSubmit_w}>
                        Đăng nhập
                    </Button>
                </Form.Item>
            </Form>
        </div>
    )
});
export default Login;
