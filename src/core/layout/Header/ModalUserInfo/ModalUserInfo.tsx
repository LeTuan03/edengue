import React, {useEffect, useState} from "react";
import {Button, Col, Form, Input, Modal, Row, Space} from "antd";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {useTranslation} from "react-i18next";
import uiUtils from "@ord-core/utils/ui.utils";
import FloatLabel from "@ord-components/forms/FloatLabel";
import {UserApiResourceService} from "@api/my-shop/UserApiResourceService";
import {useStore} from "@ord-store/index";
import {CloseOutlined, SaveOutlined} from "@ant-design/icons";
import {HotkeysProvider, useHotkeys} from "react-hotkeys-hook";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";

const ModalUserInfo = (props: {
  isVisible?: boolean;
  onClose: () => void;
}) => {
  const { sessionStore } = useStore();
  const [form] = Form.useForm();
  const { t } = useTranslation("user-info");
  const firstFocusRef = useAutoFocus();

  const handleCancel = () => {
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
    </>
  );

  useEffect(() => {
    if (sessionStore.appSession.user) {
      form.setFieldsValue({
        name:sessionStore.appSession.user.name,
        phoneNumber:sessionStore.appSession.user.phoneNumber,
        email:sessionStore.appSession.user.email,
      })
    }
  })

  return (
      <Modal
        title={t("userInfo.title")}
        open={props.isVisible}
        // onOk={handleOk}
        onClose={handleCancel}
        onCancel={handleCancel}
        footer={Footer}
      >
        <Form
          form={form}
          layout="vertical"
          name="userInfo"
        >
          <Form.Item name="publishViewEmpId" hidden></Form.Item>
          <Row gutter={16}>
            <Col span={24}>
              <FloatLabel label={t('name')} >
                    <Form.Item name='name' rules={[ValidateUtils.requiredWithText(t("name")),ValidateUtils.maxLengthWithText(100,t("name"))]}>
                        <Input  ref={firstFocusRef} allowClear disabled />
                    </Form.Item>
                </FloatLabel>
            </Col>
            <Col span={24}>
              <FloatLabel label={t("userInfo.email")}  >
                <Form.Item
                  name="email"
                  rules={[
                    ValidateUtils.email,ValidateUtils.requiredWithText(t("userInfo.email")),ValidateUtils.maxLengthWithText(255,t("userInfo.email"))
                  ]}
                >
                  <Input  allowClear disabled/>
                </Form.Item>
              </FloatLabel>
            </Col>
            <Col span={24}>
              <FloatLabel label={t("userInfo.phoneNumber")} >
                <Form.Item
                  name="phoneNumber"
                  rules={[
                    ValidateUtils.phoneNumberVietNam
                  ]}
                >
                  <OrdInputRegexText regex={RegexUtil.NumberOnly} onKeyDown={disableSpaceInputCode} maxLength={20} disabled/>
                </Form.Item>
              </FloatLabel>
            </Col>
          </Row>
        </Form>
      </Modal>
  );
};

export default ModalUserInfo;
