import React, {useEffect, useRef, useState} from "react";
import {Button, Col, Form, Input, Modal, Row, Space} from "antd";
import {useTranslation} from "react-i18next";
import uiUtils from "@ord-core/utils/ui.utils";
import {CloseOutlined, SaveOutlined} from "@ant-design/icons";
import {ImportExcelButton} from "@ord-components/excel/ImportExcelButton";
import UiUtils from "@ord-core/utils/ui.utils";
import Utils from "@ord-core/utils/utils";
import {CommonResultDtoReportLargeScaleSummaryDto, ReportLargeScaleSummaryDto} from "@api/my-shop/index.defs";
import {EpidemicMonitoringImportFilter} from "@pages/EpidemicMonitoring/EpidemicMonitoringImportFilter";
import {ReportOutbreakSummaryApiResourceService} from "@api/my-shop/ReportOutbreakSummaryApiResourceService";
import FileSaver from "file-saver";
import {ReportLargeScaleSummaryApiResourceService} from "@api/my-shop/ReportLargeScaleSummaryApiResourceService";

const ImportLargeScaleModal = (props: {
    isVisible?: boolean;
    onClose: () => void;
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [file, setFile] = useState<File | undefined>(undefined);
    const [message, setMessage] = useState('');
    const {t} = useTranslation("report-large-scale-outbreak");
    const [form] = Form.useForm();
    const [hiddenButton, setHiddenButton] = useState<boolean>(true);
    const [result, setResult] = useState<ReportLargeScaleSummaryDto | null>(null);
    const [disabled, setDisabled] = useState<boolean>(false);
    const fileUploadRef = useRef<{ clearFiles: () => void } | null>(null);

    useEffect(() => {
        setMessage('');
        if (file) {
            onValidate().then();
        }
    }, [file]);

    useEffect(() => {
        setHiddenButton(!file || result == null);
    }, [file, result]);

    const handleFormChange = async () => {
        try {
            await form.validateFields(); // Kiểm tra toàn bộ form
            setDisabled(false); // Nếu hợp lệ, enable button
        } catch (error: any) {
            if (error.errorFields.length === 0) {
                setDisabled(false);
            } else {
                setDisabled(true);
            }
        }
    };

    const handleOk = async () => {
        setIsLoading(true);
        UiUtils.setBusy();
        try {
            form.validateFields()
                .then(async () => {
                    const body = {
                        ...result,
                        year: Number(form.getFieldValue('year')),
                        typeReport: form.getFieldValue('typeReport'),
                        month: Number(form.getFieldValue('month')),
                        week: Number(form.getFieldValue('week'))
                    };
                    const response = await ReportLargeScaleSummaryApiResourceService.importExcel({
                        body: body
                    })
                    setHiddenButton(true);

                    if (response.isSuccessful) {
                        UiUtils.showSuccess(t('success'))
                        handleCancel();
                    } else {
                        UiUtils.showError(response.errorTranslate || t('actionError'))
                    }
                })
        } catch {
            UiUtils.showError(t('actionError'))
            setMessage && setMessage(t('actionError'));
        } finally {
            setIsLoading(false);
            UiUtils.clearBusy();
        }
    }
    const handleCancel = () => {
        fileUploadRef.current?.clearFiles();
        setMessage('');
        props.onClose();
    };

    const onValidate = async () => {
        try {
            await form.validateFields().then();
            UiUtils.setBusy();
            setMessage('');
            const response: CommonResultDtoReportLargeScaleSummaryDto = await ReportLargeScaleSummaryApiResourceService.validateImportExcel({
                file: file,
                communeId: form.getFieldValue('communeId')
            });

            if (response.isSuccessful) {
                setResult(response.data ?? null);
            } else {
                setResult(null);
                setMessage(response.errorTranslate ?? response.errorMessage ?? t('errorDefaultMessage'));
            }
        } catch (ex) {
            setResult(null);
            // @ts-ignore
            setMessage(ex.message);
        } finally {
            UiUtils.clearBusy()
        }
    }

    const handlerDownloadTemplate = async () => {
        try {
            await form.validateFields();

            const communeId = form.getFieldValue('communeId');
            if (Utils.isNullOrEmpty(communeId)) {
                uiUtils.showError(t('inputRequireCommune'))
                return
            }
            UiUtils.setBusy();
            const blobResult = await ReportLargeScaleSummaryApiResourceService.downloadTemplateImport({communeId: communeId}, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileTemplateName');
            FileSaver.saveAs(blobResult, fileName);
            setMessage('');
        } catch {
            setMessage(t('actionError'));
        } finally {
            UiUtils.clearBusy();
        }
    }
    const Footer = (
        <>
            <Button className='me-2' onClick={() => handleCancel()}>
                <Space.Compact><Space><CloseOutlined className="me-1"/></Space>{t('cancelModal')}
                </Space.Compact>
            </Button>
            <Button className='me-2' onClick={() => handleOk()} disabled={hiddenButton} loading={isLoading}
                    type={'primary'}>
                <Space.Compact><Space><SaveOutlined className="me-1"/></Space>{t('saveListValid')}
                </Space.Compact>
            </Button>
        </>
    );
    return (
        <Modal
        title={t("importFromExcel")}
            open={props.isVisible}
            onOk={handleOk}
            confirmLoading={isLoading}
            onClose={handleCancel}
            onCancel={handleCancel}
            footer={Footer}
            width={900}
            destroyOnClose
        >
            <Form form={form} layout='vertical' onFinish={handleOk} onValuesChange={handleFormChange}
                  onFinishFailed={() => uiUtils.showCommonValidateForm()}>
                <EpidemicMonitoringImportFilter/>
                <ImportExcelButton onChangeFile={setFile} messageError={message} disabled={disabled} ref={fileUploadRef}
                                   onClickDownloadTemplate={handlerDownloadTemplate}></ImportExcelButton>
            </Form>
        </Modal>
    );
};

export default ImportLargeScaleModal;
