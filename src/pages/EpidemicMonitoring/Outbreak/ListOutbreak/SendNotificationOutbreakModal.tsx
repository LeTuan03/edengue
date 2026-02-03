import { Form, FormInstance, Input, Modal, Row } from "antd";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { observer } from "mobx-react-lite";
import { FooterCrudSaveDisableIfInvalidModal } from "@ord-components/crud/FooterCrudSaveDisableIfInvalidModal";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import { EditorInput } from "@ord-components/forms/EditorInput";
import FloatLabel from "@ord-components/forms/FloatLabel";
import validateUtils from "@ord-core/utils/validate.utils";
import { NotificationStatusEnum, NotificationTypeEnum, OutbreakPagedOutputDto } from "@api/my-shop/index.defs";
import { SystemNotificationsApiResourceService } from "@api/my-shop/SystemNotificationsApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import utils from "@ord-core/utils/utils";

const SendNotificationOutbreakModal = (prop: {
    onClose?: () => void,
    open: boolean,
    outbreak: OutbreakPagedOutputDto | undefined
}) => {
    const { t } = useTranslation('activity-monitoring-intervention');
    const [form] = Form.useForm();
    const closeModalCrud = () => {
        if (prop.onClose) {
            prop.onClose();
        }
    }
    const onOkModal = () => {
        if (form) {
            form.submit();
        }
    }

    useEffect(() => {
        if (!utils.isNullOrEmpty(prop.outbreak)) {
            form.setFieldsValue({
                messageTitle: t('titleDefaultOutbreak') + ' ' + (prop.outbreak?.code ?? ''),
                messageType: NotificationTypeEnum.INFOMATION,
                messageDate: new Date,
                sendDate: new Date,
                status: NotificationStatusEnum.SENT,
                isActivityMonitoring: true,
                lstCommune: [prop.outbreak?.communeId]
            })
        }
    }, [prop.outbreak]);

    const onSaveCreateOrUpdate = async (data: any) => {
        uiUtils.setBusy();
        try {
            const body = form.getFieldsValue()
            SystemNotificationsApiResourceService.create({
                body: body
            }).then((ret) => {
                if (ret.isSuccessful) {
                    uiUtils.showSuccess(t('sendNotificationSuccess'))
                    closeModalCrud();
                } else {
                    uiUtils.showError(ret.errorTranslate)
                }
            })
        } catch (e) {
            console.error(e);
        } finally {
            uiUtils.clearBusy();
        }
    }

    return (
        <Modal title={t('titleModal')}
            open={prop.open}
            width={800}
            maskClosable={false}
            onCancel={closeModalCrud}
            style={{ top: '30px' }}
            onOk={onOkModal}
            destroyOnClose
            footer={<FooterCrudSaveDisableIfInvalidModal
                form={form}
                hasAddNewContinue={false}
                isAddNewContinue={false}
                hiddenOk={false}
                onOk={onOkModal} onCancel={closeModalCrud} showEditBtn={false} />}
        >
            <Form autoComplete="off"
                form={form}
                layout='vertical'
                clearOnDestroy
                disabled={false}
                onFinish={onSaveCreateOrUpdate}
                onFinishFailed={() => uiUtils.showCommonValidateForm()}>
                <Row gutter={16}>
                    <ColSpanResponsive span={24}>
                        <FloatLabel required label={t('messageTitle')}>
                            <Form.Item name={'messageTitle'} rules={[validateUtils.required, validateUtils.maxLength(255)]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('messageBody')} required>
                            <Form.Item
                                name="messageBody"
                                rules={[validateUtils.required]}
                            >
                                <EditorInput />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <Form.Item name={'messageType'} hidden />
                    <Form.Item name={'messageDate'} hidden />
                    <Form.Item name={'sendDate'} hidden />
                    <Form.Item name={'status'} hidden />
                    <Form.Item name={'lstCommune'} hidden />
                    <Form.Item name={'isActivityMonitoring'} hidden />
                </Row>
                <div hidden>
                    <Form.Item name={'disableHostKeyScopeForm'} initialValue={false}></Form.Item>
                </div>
            </Form>
        </Modal>
    );
}
export default observer(SendNotificationOutbreakModal);
