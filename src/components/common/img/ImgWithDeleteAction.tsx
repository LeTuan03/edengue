import {Button, Image} from "antd";
import {DeleteIcon} from "@ord-components/icon/DeleteIcon";
import React, {useState} from "react";
import {OrdConfirmProps} from "@ord-components/confirm/OrdConfirm";
import UiUtils from "@ord-core/utils/ui.utils";
import {useTranslation} from "react-i18next";
import {EyeOutlined} from "@ant-design/icons";
import {CloseIconCustom} from "@ord-core/theme/icon.config";

interface Props {
    children: React.ReactNode,
    onRemove: () => void
    url?: string
    disabledForm?: boolean
}

const ImgWithDeleteAction = (props: Props) => {
    const {children, onRemove, url, disabledForm} = props;
    const [t] = useTranslation('product');

    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState('');

    const handleRemove = () => {
        const input: OrdConfirmProps = {
            title: t('confirm'),
            icon: 'warning',
            content: <> {t('deleteImageConfirm', {
                img: t('imageProductTitle')
            })} </>,
            cancelLabel: <>
                <CloseIconCustom/> <b>{t('cancelLabel')} </b>
            </>,
            okLabel: <>
                {t('okLabel')}
            </>,
            isDanger: true,
            onOk: onRemove
        };
        UiUtils.showConfirm(input);
    }

    const handlePreview = async () => {
        setPreviewImage(url || '');
        setPreviewOpen(true);
    };

    return <>
        <div className="relative group product-img">
            {children}
            <div
                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"
            >
                <Button type='default' disabled={false} icon={<EyeOutlined/>} onClick={handlePreview}
                        className="mr-2 bg-white p-2 rounded-md shadow-md transition-colors">
                </Button>
                {
                    !disabledForm && <Button icon={<DeleteIcon/>} onClick={handleRemove}
                                             className="bg-white p-2 rounded-md shadow-md hover:bg-red-500 hover:text-white transition-colors">
                    </Button>
                }
            </div>
        </div>
        {previewImage && (
            <Image
                wrapperStyle={{display: 'none'}}
                preview={{
                    visible: previewOpen,
                    onVisibleChange: (visible) => setPreviewOpen(visible),
                    afterOpenChange: (visible) => !visible && setPreviewImage(''),
                }}
                src={previewImage}
            />
        )}
    </>;
}
export default ImgWithDeleteAction;
