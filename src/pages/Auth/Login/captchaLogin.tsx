import {Button, Col, Form, Input, Row, Space, Spin} from "antd";
import React, {useEffect, useState} from "react";
import {FileAppServiceService} from "@api/my-shop/FileAppServiceService";
import {ReloadOutlined} from "@ant-design/icons";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";

export const CaptchaLogin = () => {
    const form = Form.useFormInstance();
    const [captchaImage, setImg] = useState('');
    const [loading, setLoading] = useState(false);
    const loadCaptcha = async () => {
        setLoading(true);
        try {
            const {captchaId, captchaImgBase64} = await FileAppServiceService.captchaImg();
            form.setFieldValue('captchaCode', '');
            form.setFieldValue('captchaId', captchaId);
            form.setFieldValue('disableSubmit', true);
            setImg(captchaImgBase64);
        } finally {
            setLoading(false);
        }

    }
    const reloadCaptchaTick_w = Form.useWatch('reloadCaptchaTick');
    useEffect(() => {
        loadCaptcha().then();
    }, [reloadCaptchaTick_w]);

    const captchaCode_w = Form.useWatch('captchaCode');
    useEffect(() => {
        const validCode = captchaCode_w && captchaCode_w.length == 6;
        form.setFieldValue('disableSubmit', !validCode);
    }, [captchaCode_w]);

    return (<>
        <Spin spinning={loading} tip={'Đang xử lý'}>
            <label>Mã bảo vệ</label>
            <div hidden>
                <Form.Item name={'disableSubmit'} initialValue={true}></Form.Item>
                <Form.Item name={'captchaId'} initialValue={''}></Form.Item>
                <Form.Item name={'reloadCaptchaTick'} initialValue={0}></Form.Item>

            </div>

            <div className="flex flex-wrap items-center justify-between mb-2">
                <div>
                    <img
                        src={captchaImage}
                        alt="captcha"
                        style={{height: "60px"}}
                    />
                </div>
                <div className="flex items-center">
                    <Button
                        icon={<ReloadOutlined style={{fontSize: 22}}/>}
                        onClick={loadCaptcha}
                        style={{width: "60px", height: "60px"}}
                    />
                </div>
            </div>
            <Form.Item name={'captchaCode'} initialValue={''}>
                <OrdInputRegexText maxLength={6} regex={/^[a-zA-Z0-9]*$/}
                                   className={'w-full'} placeholder={'Vui lòng nhập các ký tự trong hình bên trên'}>

                </OrdInputRegexText>
            </Form.Item>
        </Spin>

    </>);
}
