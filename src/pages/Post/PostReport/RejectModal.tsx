import React, {useEffect, useState} from "react";
import {Modal, Form, Button, Row, Col} from "antd";
import {useTranslation} from "react-i18next";
import {PostReportApiResourceService} from "@api/my-shop/PostReportApiResourceService";
import {useStore} from "@ord-store/index";
import dayjs from "dayjs";
import uiUtils from "@ord-core/utils/ui.utils";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import validateUtils from "@ord-core/utils/validate.utils";
import TextArea from "antd/es/input/TextArea";

interface RejectPostModalProps {
    visible: boolean;
    onCancel: () => void;
    record: any;
    approvedDateTime?: Date;
}

const RejectPostModalModal: React.FC<RejectPostModalProps> = ({visible, onCancel, record}) => {
    const {t} = useTranslation('post-report');
    const {postReportStore: mainStore} = useStore();
    const [form] = Form.useForm();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (record) {
            form.setFieldsValue({
                approvalStatus: record.approvalStatus,
                rejectReason: record.rejectReason,
                approvedDateTime: record.approvedDateTime ? dayjs(record.approvedDateTime) : null,
            });
        }
    }, [record]);

    const onSubmit = async (values: any) => {
        setIsLoading(true);
        try {

            const formattedDate = values.approvedDateTime
                ? dayjs(values.approvedDateTime).toDate()
                : undefined;

            const updateResponse = await PostReportApiResourceService.reject({
                id: record.id,
                body: {
                    approvalStatus: values.approvalStatus,
                    rejectReason: values.rejectReason,
                    approvedDateTime: formattedDate,
                }
            });

            if (updateResponse) {
                mainStore.triggerReload();
                form.resetFields();
                onCancel();
                uiUtils.showSuccess(t('updateSuccessReport'));
            } else {
                uiUtils.showError(t('updateFailed'));
            }
        } catch (error) {
            uiUtils.showError(t('updateError'));
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <Modal
            title={t("editApprovalStatus")}
            visible={visible}
            onCancel={onCancel}
            footer={null}
            width={768}
            destroyOnClose={true}
        >
            <Form
                form={form}
                onFinish={onSubmit}
                layout="vertical"
                initialValues={{
                    approvalStatus: record?.approvalStatus,
                    rejectReason: record?.rejectReason,
                    approvedDateTime: record?.approvedDateTime ? dayjs(record.approvedDateTime) : null,
                }}
            >
                <ColSpanResponsive span={24}>
                    <FloatLabel label={t('rejectReasons')} required>
                        <Form.Item name={'rejectReason'} rules={[validateUtils.maxLength(512), validateUtils.required]}>
                            <TextArea></TextArea>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <Row gutter={16} justify="end">
                    <Col span={6}>
                        <Button key="close" onClick={onCancel} block>
                            {t("close")}
                        </Button>
                    </Col>
                    <Col span={6}>
                        <Button
                            type="primary"
                            htmlType="submit"
                            block
                            loading={isLoading}
                        >
                            {t('Reject')}
                        </Button>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};

export default RejectPostModalModal;
