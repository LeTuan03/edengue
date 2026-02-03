import React, {useState} from "react";
import {Button, Upload, Checkbox, Form, Row, Modal, UploadProps} from "antd";
import {useTranslation} from "react-i18next";
import {EnumFolderDtoType, FolderDto} from "@api/my-shop/index.defs";
import {UploadOutlined} from "@ant-design/icons";
import {FooterCrudSaveDisableIfInvalidModal} from "@ord-components/crud/FooterCrudSaveDisableIfInvalidModal";
import uiUtils from "@ord-core/utils/ui.utils";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useSelectUserByAddress} from "@ord-components/forms/select/selectDataSource/useSelectUserByAddress";
import {useWatch} from "antd/es/form/Form";
import {FileManageApiResourceService} from "@api/my-shop/FileManageApiResourceService";
import {FileAppServiceService} from "@api/my-shop/FileAppServiceService";
import './index.scss';

const FileUploadModal = (prop: {
    onClose?: () => void,
    folderData: FolderDto | undefined,
    open: boolean,
}) => {
    const {t} = useTranslation('file-manage');
    const [form] = Form.useForm();
    const [lstFileUpload, setLstFileUpload] = useState<any[]>([]);
    const [saving, setSaving] = useState(false);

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

    const handleChangeFile: UploadProps['onChange'] = (info) => {
        setLstFileUpload(info.fileList);
    };

    const onSaveCreateOrUpdate = async (data: any) => {
        setSaving(true);
        try {
            let checkSize = false;
            for (const x of lstFileUpload) {
                if ((x.size ?? x?.originFileObj?.size) / 1024 / 1024 > 15) {
                    checkSize = true;
                    break;
                }
            }
            if (checkSize) {
                uiUtils.showError(t('maxSizeExcelPlaceholder'));
                return;
            }
            const uploadPromises = lstFileUpload.map(async (x) => {
                const item = [x.originFileObj ?? x] as any;
                try {
                    const uploadDto = await FileAppServiceService.uploadFile({file: item});
                    if (!uploadDto.isSuccessful) {
                        throw new Error("Upload error");
                    }
                    return {
                        fileName: uploadDto?.data?.fileName + "",
                        documentId: uploadDto?.data?.documentId + "",
                    };
                } catch (error) {
                    return null; // Trả về null nếu thất bại
                }
            });

            const results = await Promise.all(uploadPromises);

            // Kiểm tra nếu có lỗi
            if (results.includes(null)) {
                uiUtils.showError(t('failed'));
            } else {
                const body = form.getFieldsValue()
                FileManageApiResourceService.createMultiDocument({
                    body: {
                        ...body,
                        folderId: prop.folderData ? prop.folderData.id : null,
                        isPublic: prop.folderData?.type == EnumFolderDtoType.REPORT ? true : (body.isPublic ?? false),
                        files: results
                    }
                }).then((ret) => {
                    if (ret.isSuccessful) {
                        uiUtils.showSuccess(t('uploadFileSuccess'))
                        closeModalCrud();
                    } else {
                        uiUtils.showError(ret.errorTranslate)
                    }
                })
            }
        } catch (e) {
            console.error(e);
        } finally {
            setSaving(false);
        }

    }
    const beforeUpload = async (file: File) => {
        return file.size / 1024 / 1024 > 15;
    };
    return (
        <Modal
            className="file-manage-modal"
            title={t('uploadFile')}
            open={prop.open}
            width={800}
            maskClosable={false}
            onCancel={closeModalCrud}
            style={{top: '50px'}}
            onOk={onOkModal}
            destroyOnClose
            footer={<FooterCrudSaveDisableIfInvalidModal
                form={form}
                hasAddNewContinue={false}
                isAddNewContinue={false}
                hiddenOk={false}
                onOk={onOkModal} onCancel={closeModalCrud} showEditBtn={false}
                loading={saving}
            />}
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
                        <Upload
                            beforeUpload={beforeUpload}
                            onChange={handleChangeFile}
                            maxCount={10}
                            multiple
                            accept=".pdf,.doc,.docx,.xls,.xlsx"
                        >
                            <Button icon={<UploadOutlined/>}>
                                {t('selectFilePlaceholder')}
                            </Button>
                        </Upload>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <p className="mt-5">{t('infoImportPlaceholder')}</p>
                        <p>{t('maxSizeExcelPlaceholder')}</p>
                    </ColSpanResponsive>
                    {prop.folderData?.type != EnumFolderDtoType.REPORT && <>
                        <ColSpanResponsive span={24}>
                            <Form.Item name='isPublic' valuePropName="checked" initialValue={false}>
                                <Checkbox>{t('fileIsPublic')}</Checkbox>
                            </Form.Item>
                        </ColSpanResponsive>
                        {!isPublic && <ColSpanResponsive span={24}>
                            <FloatLabel label={t('userIds')}>
                                <Form.Item name={'userIds'}>
                                    <OrdSelect mode={"multiple"} datasource={userOptions} allowClear
                                               placeholder={t('selectUser')}
                                    ></OrdSelect>
                                </Form.Item>
                            </FloatLabel>
                        </ColSpanResponsive>}
                    </>}
                </Row>
            </Form>
        </Modal>
    );
}
export default FileUploadModal;
