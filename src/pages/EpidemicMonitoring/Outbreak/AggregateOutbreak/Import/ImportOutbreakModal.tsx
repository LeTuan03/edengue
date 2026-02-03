import React, { useEffect, useRef, useState } from "react";
import { Button, Form, Modal, Space, Table } from "antd";
import { useTranslation } from "react-i18next";
import uiUtils from "@ord-core/utils/ui.utils";
import Utils from "@ord-core/utils/utils";
import { CloseOutlined, SaveOutlined } from "@ant-design/icons";
import { EpidemicMonitoringImportFilter } from "@pages/EpidemicMonitoring/EpidemicMonitoringImportFilter";
import {
    CommonResultDtoReportOutbreakSummaryImportTotalOutputDto, FileImportErrorDto,
    ReportOutbreakSummaryImportOutputDto,
    UserTypeEnum
} from "@api/my-shop/index.defs";
import FileSaver from "file-saver";
import { useStore } from "@ord-store/index";
import { ImportMultipleExcelButton } from "@ord-components/excel/ImportMultipleExcelButton";
import { ReportOutbreakSummaryApiResourceService } from "@api/my-shop/ReportOutbreakSummaryApiResourceService";

const ImportAggregateOutbreakModal = (props: {
    isVisible?: boolean;
    onClose: () => void;
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [file, setFile] = useState<any[]>([]);
    const [message, setMessage] = useState('');
    const { t } = useTranslation("aggregate-outbreak");
    const [form] = Form.useForm();
    const [hiddenButton, setHiddenButton] = useState<boolean>(true);
    const [result, setResult] = useState<ReportOutbreakSummaryImportOutputDto[] | null>(null);
    const [disabled, setDisabled] = useState<boolean>(false);
    const { sessionStore } = useStore();
    const [lstError, setLstError] = useState<FileImportErrorDto[]>([]);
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

    useEffect(() => {
        const user = sessionStore.appSession.user;
        if (user?.userType == UserTypeEnum.COMMUNE) {
            setDisabled(false)
        }
        setLstError([]);
    }, []);

    const handleFormChange = async () => {
        try {
            await form.validateFields(); // Kiểm tra toàn bộ form
            setDisabled(false); // Nếu hợp lệ, enable button
            onValidate().then();
        } catch (error: any) {
            if (error.errorFields.length === 0) {
                setDisabled(false);
                onValidate().then();
            } else {
                setDisabled(true);
            }
        }
    };

    const handleOk = async () => {
        setIsLoading(true);
        uiUtils.setBusy();
        try {
            form.validateFields()
                .then(async () => {
                    const body = {
                        year: Number(form.getFieldValue('year')),
                        typeReport: form.getFieldValue('typeReport'),
                        month: Number(form.getFieldValue('month')),
                        week: Number(form.getFieldValue('week')),
                        provinceId: form.getFieldValue('provinceId'),
                        lstItems: result || undefined
                    };
                    uiUtils.setBusy();
                    setIsLoading(true);
                    const response = await ReportOutbreakSummaryApiResourceService.importExcel({
                        body: body
                    }).finally(() => {
                        setIsLoading(false);
                        uiUtils.clearBusy();
                    });
                    setHiddenButton(true);

                    if (response.isSuccessful) {
                        uiUtils.showSuccess(t('success'))
                        handleCancel();
                    } else {
                        uiUtils.showError(response.errorMessage || t('actionError'))
                        setMessage && setMessage(response.errorMessage || t('actionError'));
                    }
                })
        } catch {
            uiUtils.showError(t('actionError'))
            setMessage && setMessage(t('actionError'));
        } finally {
            setIsLoading(false);
            uiUtils.clearBusy();
        }
    }

    const handleCancel = () => {
        fileUploadRef.current?.clearFiles();
        setLstError([]);
        setFile([]);
        setMessage('');
        props.onClose();
    };

    const changeFile = (file: any[]) => {
        setFile(file);
    }

    const onValidate = async () => {
        try {
            await form.validateFields().then();
            uiUtils.setBusy();
            setMessage('');
            if (file.length <= 0) {
                setResult(null);
                return;
            }
            const lst: any[] = file.map(x => {
                return x?.originFileObj ?? x;
            })

            const body = {
                typeReport: form.getFieldValue('typeReport'),
                year: form.getFieldValue('year'),
                month: form.getFieldValue('month'),
                week: form.getFieldValue('week'),
                provinceCode: form.getFieldValue('provinceCode'),
                // districtCode: form.getFieldValue('districtCode'),
                communeId: form.getFieldValue('communeId'),
            }

            const response: CommonResultDtoReportOutbreakSummaryImportTotalOutputDto = await ReportOutbreakSummaryApiResourceService.validateImportMultiExcel({
                //@ts-ignore
                files: lst,
                templateInput: JSON.stringify(body),
            });

            if (response.isSuccessful) {
                setLstError(response.data?.lstError ?? [])
                if (response.data?.isValid) {
                    setResult(response.data?.lstItems ?? null);
                } else {
                    setResult(null);
                }

            } else {
                setResult(null);
                setMessage(response.errorMessage ?? t('errorDefaultMessage'));
            }
        } catch (ex) {
            setResult(null);
            // @ts-ignore
            setMessage(ex.message);
        } finally {
            uiUtils.clearBusy()
        }
    }

    const handlerDownloadTemplate = async () => {
        try {
            await form.validateFields();
            uiUtils.setBusy();
            const req = {
                typeReport: form.getFieldValue('typeReport'),
                year: form.getFieldValue('year'),
                month: form.getFieldValue('month'),
                week: form.getFieldValue('week'),
                provinceCode: form.getFieldValue('provinceCode'),
                // districtCode: form.getFieldValue('districtCode'),
                communeId: form.getFieldValue('communeId'),
            }
            if (!Utils.isNullOrEmpty(form.getFieldValue('communeId'))) {
                const blobResult = await ReportOutbreakSummaryApiResourceService.downloadTemplateImport(
                    {
                        body: req
                    },
                    {
                        responseType: 'blob'
                    }) as any;
                const fileName = form.getFieldValue("communeName") + "_" + t('fileExcel.FileTemplateName');
                FileSaver.saveAs(blobResult, fileName);
            } else {
                const blobResult = await ReportOutbreakSummaryApiResourceService.downloadTemplateImportZip(
                    {
                        body: req
                    },
                    {
                        responseType: 'blob'
                    }) as any;
                const fileName = form.getFieldValue("provinceName") + "_" + t('fileZip.FileTemplateName');
                FileSaver.saveAs(blobResult, fileName);
            }
           
            setMessage('');
        } catch {
            setMessage(t('actionError'));
        } finally {
            uiUtils.clearBusy();
        }
    }

    const Footer = (
        <>
            <Button className='me-2' onClick={() => handleCancel()}>
                <Space.Compact><Space><CloseOutlined className="me-1" /></Space>{t('cancelModal')}
                </Space.Compact>
            </Button>
            <Button className='me-2' onClick={() => handleOk()} disabled={hiddenButton} loading={isLoading}
                type={'primary'}>
                <Space.Compact><Space><SaveOutlined className="me-1" /></Space>{t('saveListValid')}
                </Space.Compact>
            </Button>
        </>
    );

    // @ts-ignore
    return (
        <Modal
            title={t("importFromExcel")}
            open={props.isVisible}
            onOk={handleOk}
            confirmLoading={isLoading}
            onClose={handleCancel}
            onCancel={handleCancel}
            footer={Footer}
            width={1000}
            destroyOnClose
        >
            <Form form={form} layout='vertical' onFinish={handleOk} onValuesChange={handleFormChange}
                onFinishFailed={() => uiUtils.showCommonValidateForm()}>
                <EpidemicMonitoringImportFilter isRequired={false} />
                <ImportMultipleExcelButton onChangeFile={changeFile} messageError={message} disabled={disabled}
                    ref={fileUploadRef}
                    lstFileError={lstError}
                    onClickDownloadTemplate={handlerDownloadTemplate}></ImportMultipleExcelButton>
            </Form>
        </Modal>
    );
};

export default ImportAggregateOutbreakModal;
