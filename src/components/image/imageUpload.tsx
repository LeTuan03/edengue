import React, {useEffect, useState} from 'react';
import {Button, Form, Upload, UploadProps} from 'antd';
import ImgCrop from 'antd-img-crop';
import {GetFileUrl} from "@ord-core/service-proxies/axios.base";
import {Trans, useTranslation} from "react-i18next";
import {UploadImgUtil} from "@ord-core/utils/img.util";
import {DeleteOutlined, LoadingOutlined, PlusOutlined} from "@ant-design/icons";
import {FileAppServiceService} from "@api/my-shop/FileAppServiceService";
import uiUtils from '@ord-core/utils/ui.utils';
import UiUtils from "@ord-core/utils/ui.utils";
import {CommonResultDtoSeaweedFSUploadOutput} from "@api/my-shop/index.defs";
import "./detail.scss";

export const ImageUpload = (props: {
    value?: any;
    isView?: boolean;
    alt?: string;
    onChange?: (value: any) => void
    disabled?: boolean;
}) => {
    const [loading, setLoading] = useState(false);
    const [documentId, setDocumentId] = useState<string | null>(null);
    const {t} = useTranslation('common');
    const [imageUrl, setImageUrl] = useState<string>();

    const uploadButton = (
        <button style={{border: 0, background: 'none'}} type="button">
            {loading ? <LoadingOutlined/> : <PlusOutlined/>}
            <div style={{marginTop: 8}}>Upload</div>
        </button>
    );

    const removeImg = () => {
        UiUtils.showConfirm({
            title: t('confirmRemoveImg'),
            content: (<Trans ns={'common'}
                             i18nKey="confirmRemoveImg"
                             components={{italic: <i/>, bold: <strong/>}}></Trans>),
            onOk: (d) => {
                if (documentId) {
                    UiUtils.setBusy();
                    FileAppServiceService.deleteImage({
                        id: documentId
                    }).then(() => {
                        setImageUrl(undefined);
                        if (props.onChange) {
                            props.onChange(null);
                        }
                    }).catch(ex => {
                        UiUtils.showError(t("remove_image_error"))
                    }).finally(UiUtils.clearBusy);
                }
            }
        })
    }

    useEffect(() => {
        if (props.value) {
            setImageUrl(GetFileUrl(props.value));
            setDocumentId(props.value);
        }
    }, [props.value]);

    return (
        <>
            {/*<ImgCrop rotationSlider>*/}
            <Upload
                name="signature"
                listType="picture-card"
                className="signature-image-upload"
                showUploadList={false}
                customRequest={async ({file, onSuccess, onError}) => {
                    try {
                        setLoading(true);
                        const uploadDto: CommonResultDtoSeaweedFSUploadOutput = await FileAppServiceService.uploadImage({
                            file: [file] as any
                        });
                        setLoading(false);

                        if (uploadDto.isSuccessful) {
                            setDocumentId(uploadDto.data?.documentId ?? null);
                            setImageUrl(GetFileUrl(uploadDto.data?.documentId ?? ""));

                            props.onChange?.(uploadDto.data?.documentId + "");
                            onSuccess?.(uploadDto, file);
                        } else {
                            onError?.(new Error("Upload failed"));
                        }
                    } catch (err) {
                        setLoading(false);
                        uiUtils.showError("Upload error");
                        onError?.(err as any);
                    }
                }}
                disabled={props.disabled}
                style={{width: 350, height: 350}}
            >
                {imageUrl ? (
                    <img src={imageUrl} alt={props.alt || ""} style={{width: "100%"}}/>
                ) : (
                    uploadButton
                )}
            </Upload>
            {/*</ImgCrop>*/}
            {
                imageUrl && <Button className='mt-2' size={'small'}
                                    onClick={removeImg}
                                    title={"Xóa ảnh"}
                                    disabled={props.disabled}
                                    danger={true}><DeleteOutlined/></Button>
            }
        </>
    )
}
