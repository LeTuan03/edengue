import React, {memo} from "react";
import {TplFileInfo} from "@api/my-shop/index.defs";
import {Button} from "antd";
import {DownloadOutlined} from "@ant-design/icons";
import {useTranslation} from "react-i18next";
import {handleDownloadFileByFileInfo} from "@ord-components/excel/ExcelFileHelper";

const GroupButtonFileExcel = ({fileValid, fileInValid, countValid, countInValid, setMessage}:
                                  {
                                      fileValid: TplFileInfo,
                                      countValid: number,
                                      fileInValid: TplFileInfo,
                                      countInValid: number,
                                      setMessage?: (msg: string) => void
                                  }) => {
    const {t} = useTranslation('excel');

    const download = async (file: TplFileInfo) => {
        try {
         await   handleDownloadFileByFileInfo(file);
        }catch {
            setMessage && setMessage(t('actionError'));
        }
    }

    return <>
        <Button
            className='bg-green-500 text-white mr-2 hover:!bg-green-500 hover:!text-white hover:!border-green-500'
            disabled={!countValid}
            onClick={() => download(fileValid)}>
            <DownloadOutlined/>
            {t('success')} ({countValid})
        </Button>
        <Button type='primary'
                className='mr-2'
                disabled={!countInValid}
                onClick={() => download(fileInValid)}>
            <DownloadOutlined/> {t('failed')} ({countInValid})
        </Button>
    </>
}

export default memo(GroupButtonFileExcel);
