import {LoadingOutlined, UploadOutlined} from "@ant-design/icons";
import React from "react";
import {useTranslation} from "react-i18next";
import {UploadIconCustom} from "@ord-core/theme/icon.config";

export const UploadImgBtn = () => {
    const [t] = useTranslation();
    return <>
        <button style={{border: 0, background: 'none'}} type="button">
            <div className='flex justify-center'><UploadIconCustom /></div>
            <div style={{marginTop: 8}} className={'text-[#636363] font-medium'}>
                {t('uploadImg')}
            </div>
        </button>
    </>
}
