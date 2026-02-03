import { DeleteOutlined, DownloadOutlined, PaperClipOutlined, UploadOutlined } from "@ant-design/icons";
import { Alert, Button, List, Popconfirm, Table, Tabs, Typography, Upload } from "antd";
import React, { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import './import-excel.scss';
import utils from "@ord-core/utils/utils";
import { FileImportErrorDto } from "@api/my-shop/index.defs";
import Utils from "@ord-core/utils/utils";

const DEFAULT_MAX_FILE_SIZE_MB = 2;

interface IProps {
    onChangeFile?: (file: any[]) => void;
    onClickDownloadTemplate?: () => void;
    urlDownloadTemplate?: string,
    messageError?: string | null; //message trong các trường hợp muốn custom rồi truyền vào
    maxFileSize?: number;
    disabled?: boolean;
    lstFileError: FileImportErrorDto[]
}

const inValidFileType = (fileType: string) => {
    return fileType !== "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        && fileType !== "application/vnd.ms-excel";
}

const inValidFileSize = (fileSize: number, maxFileSize: number) => {
    return maxFileSize && (fileSize > 1024 * 1024 * maxFileSize);
}

export const ImportMultipleExcelButton = forwardRef((props: IProps, ref) => {
    const { t } = useTranslation('excel');
    const {
        onChangeFile,
        onClickDownloadTemplate,
        urlDownloadTemplate,
        maxFileSize,
        messageError,
        disabled,
        lstFileError
    } = props;

    const [message, setMessage] = useState<string>('');
    const [fileList, setFileList] = useState<any[]>([]);
    const [errorList, setErrorList] = useState<any[]>([]);
    const [successList, setSuccessList] = useState<any[]>([]);

    const [paginationSuccess, setPaginationSuccess] = useState<any>({
        current: 1,
        pageSize: 5,
    });

    const [paginationError, setPaginationError] = useState<any>({
        current: 1,
        pageSize: 5,
    });

    useImperativeHandle(ref, () => ({
        clearFiles: () => setFileList([])
    }));

    const onRemove = (file: any) => {
        setMessage('');
        const newFileList = fileList.filter(item => item.uid !== file.uid);
        setFileList(newFileList);
        if (newFileList.length <= 0) {
            onChangeFile && onChangeFile([])
        } else {
            if (onChangeFile) {
                onChangeFile(newFileList);
            }
        }
    }

    useEffect(() => {
        if (messageError) {
            setMessage(messageError);
        } else {
            setMessage('');
        }
    }, [messageError]);

    useEffect(() => {
        const fileNameError = props.lstFileError?.map((item: FileImportErrorDto) => {
            return item.fileName
        });

        const fileListError = fileList.filter(item => fileNameError?.indexOf(item.name) > -1);
        if (lstFileError?.length > 0) {
            fileListError.forEach((error: any) => {
                const file = props.lstFileError.find((it: FileImportErrorDto) => {
                    return it.fileName === error.name;
                })

                if (file && Utils.isNotNull(file)) {
                    error.errorMsg = file.error;
                }
            })
        }

        setErrorList(fileListError);

        const fileListSuccess = fileList.filter(item => fileNameError?.indexOf(item.name) === -1);
        setSuccessList(fileListSuccess);

    }, [props.lstFileError]);

    const handleChange = (d: any) => {
        if (utils.isNullOrEmpty(d.fileList) || d.fileList.length <= 0) {
            return;
        }

        let newFileList = [...d.fileList];
        newFileList = newFileList.filter((file, index, self) =>
            index === self.findIndex(f => f.name === file.name)
        );

        setFileList(newFileList);
        setSuccessList(newFileList);

        let error = "";
        let errorType = "";
        let errorSize = "";
        newFileList.forEach((file: any) => {
            const finalMaxFileSize = maxFileSize || DEFAULT_MAX_FILE_SIZE_MB;
            if (inValidFileType(file.type)) {
                errorSize = errorSize + file.name + '; ';
            }
            if (inValidFileSize(file.size, finalMaxFileSize)) {
                errorType = errorType + file.name + '; ';
            }
        });

        if (!utils.isNullOrEmpty(errorType)) {
            error = t('error.onlyUploadExcel') + ': ' + errorType
        }

        if (!utils.isNullOrEmpty(errorSize)) {
            error = error + t('error.maxSizeUploadExcel') + ': ' + errorSize
        }

        if (!utils.isNullOrEmpty(error)) {
            setMessage(error)
        } else {
            onChangeFile && onChangeFile(newFileList)
        }
    };

    const successColumns = [
        {
            title: "📎 " + t('fileName'),
            dataIndex: "name",
            key: "name",
            with: 200,
            render: (text: string) => (
                <Typography.Text style={{ color: "#52c41a" }}>
                    <PaperClipOutlined style={{ marginRight: 8 }} />
                    {text}
                </Typography.Text>
            ),
        },
        {
            title: "🛠️ " + t('action'),
            key: "action",
            with: 150,
            render: (_: any, record: File) => (
                <div style={{ display: 'flex', gap: '10px' }}>
                    <Popconfirm
                        title={t('deleteConfirm')}
                        onConfirm={() => onRemove(record)}
                        okText={t('delete')}
                        cancelText={t('cancel')}
                    >
                        <Button type="link" danger icon={<DeleteOutlined />}>{t('delete')}</Button>
                    </Popconfirm>
                </div>
            ),
        },
    ];

    const errorColumns = [
        {
            title: "📎 " + t('fileName'),
            dataIndex: "name",
            key: "name",
            with: 200,
            render: (text: string) => <Typography.Text>{text}</Typography.Text>,
        },
        {
            title: t('errorMsg'),
            dataIndex: "errorMsg",
            key: "errorMsg",
            with: 250,
            render: (text: string) => <Typography.Text type="danger">{text}</Typography.Text>,
        },
        {
            title: "🛠️ " + t('action'),
            key: "action",
            with: 150,
            render: (_: any, record: File) => (
                <div style={{ display: 'flex', gap: '10px' }}>
                    <Popconfirm
                        title={t('deleteConfirm')}
                        onConfirm={() => onRemove(record)}
                        okText={t('delete')}
                        cancelText={t('cancel')}
                    >
                        <Button type="link" danger icon={<DeleteOutlined />}> {t('delete')}</Button>
                    </Popconfirm>
                </div>
            ),
        },
    ];

    const clearAllFailedFiles = () => {
        setErrorList([]);

        if (onChangeFile) {
            setFileList(successList);
            onChangeFile(successList);
        }
    }

    // @ts-ignore
    return (
        <div className={'excel-uploaded'}>
            <Upload
                multiple
                onChange={(info) => {
                    setTimeout(() => handleChange(info), 0);
                }}
                beforeUpload={() => false} // Ngăn tải lên ngay lập tức
                customRequest={(options) => {
                    const { onSuccess, onError, file, onProgress } = options;
                    // @ts-ignore
                    onSuccess("Ok");
                }}
                accept=".xlsx, .xls"
                maxCount={1000}
                fileList={fileList}
                showUploadList={false}
            >
                <Button icon={<UploadOutlined />} disabled={disabled}>{t('selectFileExcelPlaceholder')}</Button>
            </Upload>
            <ul className='mt-1'>
                <li className='mb-1'>{t('infoImportPlaceholder')}
                    {
                        !!(maxFileSize || DEFAULT_MAX_FILE_SIZE_MB) && t('error.maxSizeExcelPlaceholder', {
                            maxSize: maxFileSize || DEFAULT_MAX_FILE_SIZE_MB,
                        })
                    }
                </li>
                <li className='mb-1'>{t('importDownloadTemplate')}
                    <strong className='ml-1'>
                        <span>
                            {
                                onClickDownloadTemplate && <a className={'ms-2'} onClick={onClickDownloadTemplate}>
                                    <DownloadOutlined />
                                    {t('importDownloadTemplateBtn')}
                                </a>
                            }
                            {
                                urlDownloadTemplate &&
                                <a href={urlDownloadTemplate} target={'_blank'}>
                                    <DownloadOutlined />
                                    {t('importDownloadTemplateBtn')}
                                </a>
                            }
                        </span>
                    </strong>
                </li>
            </ul>
            {
                message &&
                <Alert message={message} type="error" showIcon style={{ whiteSpace: "pre-line" }} />
            }
            {fileList.length > 0 && (
                <Tabs
                    defaultActiveKey="1"
                    items={[
                        {
                            key: "1",
                            label: "✅ " + t('success'),
                            children: <Table columns={successColumns} dataSource={successList}
                                pagination={{
                                    current: paginationSuccess.current,
                                    pageSize: paginationSuccess.pageSize,
                                    showSizeChanger: true,
                                    pageSizeOptions: ['5', '10', '20', '50', '100', '200'],
                                    onChange: (page, pageSize) => setPaginationSuccess({
                                        current: page,
                                        pageSize
                                    }),
                                    onShowSizeChange: (current, size) => setPaginationSuccess({
                                        current: 1,
                                        pageSize: size
                                    }), // Reset về trang 1 khi đổi size
                                }}
                                footer={() => (
                                    <span className={"font-bold"}>
                                        {t('totalSuccess')} {successList?.length}
                                    </span>
                                )}
                            />,
                        },
                        {
                            key: "2",
                            label: "❌ " + t('failed'),
                            children:
                                <Table columns={errorColumns} dataSource={errorList}
                                    pagination={{
                                        current: paginationError.current,
                                        pageSize: paginationError.pageSize,
                                        showSizeChanger: true,
                                        pageSizeOptions: ['5', '10', '20', '50', '100', '200'],
                                        onChange: (page, pageSize) => setPaginationError({ current: page, pageSize }),
                                        onShowSizeChange: (current, size) => setPaginationError({
                                            current: 1,
                                            pageSize: size
                                        }), // Reset về trang 1 khi đổi size
                                    }}
                                    footer={() => (
                                        <>
                                            <span className={"font-bold"}>
                                                {t('totalFail')} {errorList?.length}
                                            </span>

                                            {errorList?.length > 0 && <p>
                                                <Button type={"default"} onClick={clearAllFailedFiles}
                                                    style={{ color: "red", marginBottom: "10px" }}>
                                                    {t('deleteAll')}
                                                </Button>
                                            </p>}
                                        </>
                                    )}

                                />,
                        },
                    ]}
                />

            )}
        </div>
    );
})

