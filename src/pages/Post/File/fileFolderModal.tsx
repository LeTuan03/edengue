import React, { useEffect } from "react";
import { Form, Row, Modal, Input } from "antd";
import { useTranslation } from "react-i18next";
import { EnumFolderDtoType, FolderDto } from "@api/my-shop/index.defs";
import { FooterCrudSaveDisableIfInvalidModal } from "@ord-components/crud/FooterCrudSaveDisableIfInvalidModal";
import uiUtils from "@ord-core/utils/ui.utils";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import validateUtils from "@ord-core/utils/validate.utils";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectUserByAddress } from "@ord-components/forms/select/selectDataSource/useSelectUserByAddress";
import { useWatch } from "antd/es/form/Form";
import { useSelectFolderType } from "@ord-components/forms/select/selectDataSource/useSelectFolderType";
import { FileManageApiResourceService } from "@api/my-shop/FileManageApiResourceService";
import './index.scss';
import useAutoFocus from "@ord-core/hooks/useAutoFocus";

const FolderModal = (prop: {
    onClose?: () => void,
    open: boolean,
    data?: FolderDto,
    disable: boolean,
    isCreateReportFolder: boolean
}) => {
    const { t } = useTranslation('file-manage');
    const firstFocusRef = useAutoFocus();
    const [form] = Form.useForm();
    const initFolder = {
        type: EnumFolderDtoType.PRIVATE,
        userIds: [],
    }
    const type = useWatch("type", form);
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
            form.setFieldsValue(prop.data ? prop.data : initFolder)
            if (prop.isCreateReportFolder){
                form.setFieldsValue({
                    type: EnumFolderDtoType.REPORT
                })
            }
        }
    }, [prop.open]);

    const onSaveCreateOrUpdate = async (data: any) => {
        uiUtils.setBusy();
        try {
            const body = form.getFieldsValue()
            FileManageApiResourceService.createOrUpdateFolder({
                body: body
            }).then((ret) => {
                if (ret.isSuccessful) {
                    uiUtils.showSuccess(t('addNewFolderSuccess'))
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
        <Modal title={prop.data?t('folderEditModal'):t('folderAddNewModal')}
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
                hiddenOk={prop.disable}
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
                    <ColSpanResponsive span={16}>
                        <FloatLabel required label={t('folderName')}>
                            <Form.Item name={'name'} rules={[validateUtils.required, validateUtils.maxLength(255)]}>
                                <Input allowClear disabled={prop.disable} placeholder={t('folderNamePlacehold')} ref={firstFocusRef}/>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={8}>
                        <FloatLabel label={t('folderType')} required>
                            <Form.Item name="type" rules={[validateUtils.required]} >
                                <OrdSelect datasource={useSelectFolderType(prop.isCreateReportFolder?1:0)} disabled={prop.disable || prop.isCreateReportFolder}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {type == EnumFolderDtoType.PRIVATE && <ColSpanResponsive span={24}>
                        <FloatLabel label={t('userIds')}>
                            <Form.Item name={'userIds'} >
                                <OrdSelect mode={"multiple"} datasource={userOptions} allowClear placeholder={t('selectUser')} disabled={prop.disable}
                                ></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>}
                    <Form.Item name={'id'} hidden />
                </Row>
            </Form>
        </Modal>
    );
}

export default FolderModal;


