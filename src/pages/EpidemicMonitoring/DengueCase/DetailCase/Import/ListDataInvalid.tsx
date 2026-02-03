import {Button, Table} from "antd";
import React from "react";
import {ColumnType} from "antd/es/table/interface";
import {useTranslation} from "react-i18next";
import {ImportShopUnitInputDto, TplFileInfo} from "@api/my-shop/index.defs";
import {DownloadOutlined} from "@ant-design/icons";
import {handleDownloadFileByFileInfo} from "@ord-components/excel/ExcelFileHelper";
import {BaseColumnImportDetailCase, BaseColumnImportShopUnit} from "./ListDataValid";

export const ErrorCell = (props: {
    product: ImportShopUnitInputDto
}) => {
    const {t} = useTranslation('import-detailed-case');
    const {listError} = props.product;

    return (<ul className={'ms-[15px] list-disc'}>
        {
            !!listError &&
            listError.map((it, idx) => (<li key={idx} className={'text-red-500'}>
                {t(it as any) as any}
            </li>))
        }
    </ul>);
}

const ListShopUnitInvalid = (props: {
    setMessage: (message: string) => void,
    data: ImportShopUnitInputDto[] | null | undefined
    fileInfo: TplFileInfo | undefined
}) => {
    const {setMessage, data, fileInfo} = props;
    const {t} = useTranslation('import-detailed-case');

    const columns: ColumnType[] = [
        {
            title: t('STT'),
            width: 50,
            key: '4',
            align:'center',
            render: (_, dto,index) => <>{index + 1}</>
        },
        {
            title: t('lyDo'),
            width: 250,
            key: '5',
            render: (_, dto) => {
                
                return <ErrorCell product={dto}/>;
            }
        },
        ...BaseColumnImportDetailCase.map(it => ({
            ...it,
            title: t(it.title as string)
        }))
    ];

    // const downloadFileError = async () => {
    //     try {
    //         await handleDownloadFileByFileInfo(fileInfo);
    //     } catch {
    //         setMessage && setMessage(t('actionError'));
    //     }
    // }

    return (<>
        <Table
            columns={columns}
            dataSource={data?.map((row, index) => ({
                key: index,
                ...row
            }))}
        />
        {/* {
            !!data?.length &&
            <div className={'mt-2 float-right'}>
                <Button onClick={downloadFileError}
                        icon={<DownloadOutlined/>}>{t('downloadListInValid', {ns: 'excel'})}</Button>
            </div>
        } */}
    </>)
}
export default ListShopUnitInvalid;
