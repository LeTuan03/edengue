import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Space, TableColumnsType, Table, Button, Upload, Checkbox, Col, Form, Row, Modal, Input, UploadProps } from "antd";
import { useTranslation } from "react-i18next";
import { DocumentViewDto, EnumFolderDtoType, FolderDocumentViewDto, FolderDto } from "@api/my-shop/index.defs";
import { UploadOutlined } from "@ant-design/icons";
import { FooterCrudSaveDisableIfInvalidModal } from "@ord-components/crud/FooterCrudSaveDisableIfInvalidModal";
import uiUtils from "@ord-core/utils/ui.utils";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import validateUtils from "@ord-core/utils/validate.utils";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectUserByAddress } from "@ord-components/forms/select/selectDataSource/useSelectUserByAddress";
import { useWatch } from "antd/es/form/Form";
import { FileManageApiResourceService } from "@api/my-shop/FileManageApiResourceService";
import './index.scss';

const FileEditModal = (prop: {
    onClose?: () => void,
    fileData: DocumentViewDto | undefined,
    folderData: FolderDto | undefined,
    open: boolean,
}) => {
    const { t } = useTranslation('file-manage');
    const [form] = Form.useForm();

    const isPublic = useWatch("isPublic", form);
    const userOptions = useSelectUserByAddress("", "", "");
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
        if (prop.open) {
            form.setFieldsValue(prop.fileData)
        }
    }, [prop.open]);
    const onSaveCreateOrUpdate = async (data: any) => {
        uiUtils.setBusy();
        try {
            const body = form.getFieldsValue()
            FileManageApiResourceService.updateDocument({
                body: {
                    ...body,
                    extension: prop.fileData?.extension
                }
            }).then((ret) => {
                if (ret.isSuccessful) {
                    uiUtils.showSuccess(t('editFileSuccess'))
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
        <Modal title={t('fileEditModal')}
            open={prop.open}
            width={800}
            maskClosable={false}
            onCancel={closeModalCrud}
            style={{ top: '50px' }}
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
                onFinish={onSaveCreateOrUpdate}
                onFinishFailed={() => uiUtils.showCommonValidateForm()}>
                <Row gutter={16}>
                    <ColSpanResponsive span={24}>
                        <FloatLabel required label={t('fileName')}>
                            <Form.Item name={'firstName'} rules={[validateUtils.required, validateUtils.maxLength(250)]}>
                                <Input allowClear addonAfter={prop.fileData?.extension} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {prop.folderData?.type != EnumFolderDtoType.REPORT && <>
                        <ColSpanResponsive span={24}>
                            <Form.Item name='isPublic' valuePropName="checked" initialValue={false}>
                                <Checkbox >{t('fileIsPublic')}</Checkbox>
                            </Form.Item>
                        </ColSpanResponsive>
                        {!isPublic && <ColSpanResponsive span={24}>
                            <FloatLabel label={t('userIds')}>
                                <Form.Item name={'userIds'} >
                                    <OrdSelect mode={"multiple"} datasource={userOptions} allowClear placeholder={t('selectUser')}
                                    ></OrdSelect>
                                </Form.Item>
                            </FloatLabel>
                        </ColSpanResponsive>}
                    </>}
                    <Form.Item name='extension' hidden />
                    <Form.Item name='id' hidden />
                </Row>
            </Form>
        </Modal>
    );
}
export default FileEditModal;
